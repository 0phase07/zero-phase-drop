import asyncio
import os
import re
import uuid
import logging
import secrets
from contextlib import suppress
from datetime import datetime, timezone
from pathlib import Path
from typing import Annotated, Literal, Optional

from bson import ObjectId
from dotenv import load_dotenv
from fastapi import FastAPI, APIRouter, Header, HTTPException, Query
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, BeforeValidator, ConfigDict, EmailStr, Field, field_validator
from pymongo import ASCENDING, DESCENDING, IndexModel
from starlette.middleware.cors import CORSMiddleware

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

client = AsyncIOMotorClient(os.environ["MONGO_URL"])
db = client[os.environ["DB_NAME"]]
logger = logging.getLogger("0phase")

INDEXES: dict[str, list[IndexModel]] = {
    "newsletter": [IndexModel([("email", ASCENDING)], name="email_unique", unique=True), IndexModel([("created_at", DESCENDING)], name="created_desc")],
    "contact_messages": [IndexModel([("created_at", DESCENDING)], name="created_desc")],
    "return_requests": [IndexModel([("reference", ASCENDING)], name="ref_unique", unique=True), IndexModel([("created_at", DESCENDING)], name="created_desc")],
}


async def ensure_indexes() -> None:
    for collection, models in INDEXES.items():
        for model in models:
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:
                logger.error("ensure_indexes(%s.%s): %s", collection, model.document["name"], exc)


PyObjectId = Annotated[str, BeforeValidator(lambda v: str(v) if isinstance(v, ObjectId) else v)]
now = lambda: datetime.now(timezone.utc).isoformat()  # noqa: E731
ORDER_RE = re.compile(r"^[#A-Za-z0-9-]{3,20}$")


class BaseDocument(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="ignore")
    id: Optional[PyObjectId] = Field(default=None, alias="_id")
    created_at: str = Field(default_factory=now)

    @classmethod
    def from_mongo(cls, doc: dict):
        return cls.model_validate(doc)

    def to_mongo(self) -> dict:
        d = self.model_dump(by_alias=True)
        if d.get("_id") is None:
            d.pop("_id", None)
        return d


class NewsletterIn(BaseModel):
    email: EmailStr
    source: str = Field(default="home", max_length=40)
    consent: bool

    @field_validator("consent")
    @classmethod
    def must_consent(cls, v):
        if not v:
            raise ValueError("Consent is required to subscribe.")
        return v


class Subscriber(BaseDocument):
    email: str
    source: str
    consent: bool


class ContactIn(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    order_number: str = Field(default="", max_length=20)
    topic: str = Field(max_length=60)
    message: str = Field(min_length=10, max_length=4000)


class ContactMessage(BaseDocument, ContactIn):
    email: str
    reference: str


class ReturnIn(BaseModel):
    order_number: str
    email: EmailStr
    product_handle: str = Field(min_length=1, max_length=80)
    size: str = Field(default="", max_length=12)
    request_type: Literal["return", "exchange"]
    exchange_size: str = Field(default="", max_length=12)
    reason: str = Field(min_length=1, max_length=80)
    notes: str = Field(default="", max_length=2000)

    @field_validator("order_number")
    @classmethod
    def valid_order(cls, v):
        v = v.strip()
        if not ORDER_RE.match(v):
            raise ValueError("Enter a valid order number.")
        return v


class ReturnRequest(BaseDocument, ReturnIn):
    email: str
    reference: str
    status: str = "received"


app = FastAPI(title="0PHASE forms API")
api = APIRouter(prefix="/api")


@api.get("/")
async def root():
    return {"service": "0phase", "status": "ok"}


@api.post("/newsletter")
async def subscribe(body: NewsletterIn):
    email = body.email.lower()
    if await db.newsletter.find_one({"email": email}):
        return {"ok": True, "already": True}
    sub = Subscriber(email=email, source=body.source, consent=body.consent)
    await db.newsletter.insert_one(sub.to_mongo())
    return {"ok": True, "already": False}


@api.post("/contact")
async def contact(body: ContactIn):
    msg = ContactMessage(**body.model_dump(), reference=f"C-{uuid.uuid4().hex[:8].upper()}")
    await db.contact_messages.insert_one(msg.to_mongo())
    return {"ok": True, "reference": msg.reference}


@api.post("/returns")
async def create_return(body: ReturnIn):
    if body.request_type == "exchange" and not body.exchange_size:
        raise HTTPException(status_code=422, detail="Select the size you want instead.")
    req = ReturnRequest(**body.model_dump(), reference=f"R-{uuid.uuid4().hex[:8].upper()}")
    await db.return_requests.insert_one(req.to_mongo())
    return {"ok": True, "reference": req.reference}


COLLECTIONS = {"newsletter": (db.newsletter, Subscriber), "contact": (db.contact_messages, ContactMessage), "returns": (db.return_requests, ReturnRequest)}


@api.get("/admin/submissions")
async def list_submissions(kind: Literal["newsletter", "contact", "returns"], x_admin_token: str = Header(default=""), limit: int = Query(100, ge=1, le=500)):
    expected = os.environ.get("ADMIN_TOKEN", "")
    if not expected or not secrets.compare_digest(x_admin_token, expected):
        raise HTTPException(status_code=401, detail="Unauthorized")
    col, model = COLLECTIONS[kind]
    docs = await col.find({}).sort("created_at", -1).limit(limit).to_list(limit)
    return [model.from_mongo(d).model_dump() for d in docs]


app.include_router(api)
app.add_middleware(CORSMiddleware, allow_credentials=True, allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","), allow_methods=["*"], allow_headers=["*"])
logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(name)s - %(levelname)s - %(message)s")


@app.on_event("startup")
async def start_index_build():
    app.state.index_task = asyncio.create_task(ensure_indexes())


@app.on_event("shutdown")
async def shutdown_db_client():
    app.state.index_task.cancel()
    with suppress(asyncio.CancelledError):
        await app.state.index_task
    client.close()
