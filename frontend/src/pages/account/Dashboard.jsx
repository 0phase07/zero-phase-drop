import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Package, MapPin, User, Heart, LogOut, Info, Check, Circle } from "lucide-react";
import { Field } from "@/components/forms/Form";
import { OfflineNotice, useAccountAction } from "@/pages/account/Auth";
import { useShop } from "@/store/ShopContext";
import { isEmail } from "@/lib/format";
import { usePageMeta } from "@/lib/usePageMeta";

const TABS = [["overview", "Overview", User], ["orders", "My orders", Package], ["addresses", "Addresses", MapPin], ["details", "Account info", User]];

export const PreviewBanner = ({ children }) => (
  <p className="flex items-start gap-2 border border-[var(--cobalt)] bg-white px-4 py-3 text-sm" data-testid="account-preview-banner"><Info size={16} className="mt-0.5 shrink-0 text-[var(--cobalt)]" />{children}</p>
);

function Orders() {
  return (
    <div data-testid="account-orders">
      <div className="border border-dashed border-black/20 p-8 text-center">
        <Package className="mx-auto text-black/40" />
        <p className="mt-4 display-mid text-2xl">No orders to show</p>
        <p className="mt-2 text-sm text-black/60">Orders appear here once accounts are connected to Shopify.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/drop" className="btn-solid" data-testid="orders-shop-link">Shop the drop</Link>
          <Link to="/account/orders/preview" className="btn-ghost" data-testid="orders-detail-preview-link">Order details layout</Link>
        </div>
      </div>
    </div>
  );
}

const blankAddr = { name: "", line1: "", city: "", postcode: "", country: "" };
function Addresses() {
  const [list, setList] = useState(() => { try { return JSON.parse(localStorage.getItem("0p_addr")) || []; } catch { return []; } });
  const [v, setV] = useState(blankAddr);
  const [err, setErr] = useState({});
  const [open, setOpen] = useState(false);
  const save = (next) => { setList(next); localStorage.setItem("0p_addr", JSON.stringify(next)); };
  const submit = (e) => {
    e.preventDefault();
    const x = {};
    Object.entries(v).forEach(([k, val]) => { if (!val.trim()) x[k] = "Required."; });
    setErr(x);
    if (Object.keys(x).length) return;
    save([...list, { ...v, id: Date.now() }]); setV(blankAddr); setOpen(false);
  };
  const on = (k) => (e) => setV({ ...v, [k]: e.target.value });
  return (
    <div className="space-y-6" data-testid="account-addresses">
      <p className="text-sm text-black/60">Saved on this device only until accounts are connected.</p>
      {list.length === 0 && !open && <p className="text-black/60" data-testid="addresses-empty">No saved addresses.</p>}
      <ul className="grid gap-4 sm:grid-cols-2">
        {list.map((a, i) => (
          <li key={a.id} className="border border-black/15 bg-white p-5" data-testid={`address-card-${i}`}>
            {i === 0 && <span className="label text-[var(--cobalt)]">Default</span>}
            <p className="mt-2 font-medium">{a.name}</p><p className="text-sm text-black/70">{a.line1}<br />{a.postcode} {a.city}<br />{a.country}</p>
            <button type="button" onClick={() => save(list.filter((x) => x.id !== a.id))} className="mt-4 label link-u text-[#d33]" data-testid={`address-remove-${i}`}>Remove</button>
          </li>
        ))}
      </ul>
      {open ? (
        <form noValidate onSubmit={submit} className="grid gap-5 border border-black/15 bg-white p-5 sm:grid-cols-2" data-testid="address-form">
          {[["name", "Full name"], ["line1", "Address"], ["city", "City"], ["postcode", "Postcode / PIN"], ["country", "Country"]].map(([k, l]) => <Field key={k} label={l} error={err[k]} className={k === "line1" ? "sm:col-span-2" : ""}><input className="field" value={v[k]} onChange={on(k)} aria-invalid={!!err[k]} data-testid={`address-${k}-input`} /></Field>)}
          <div className="flex gap-3 sm:col-span-2"><button type="submit" className="btn-solid" data-testid="address-save-button">Save address</button><button type="button" onClick={() => setOpen(false)} className="btn-ghost">Cancel</button></div>
        </form>
      ) : <button type="button" onClick={() => setOpen(true)} className="btn-solid" data-testid="address-add-button">Add address</button>}
    </div>
  );
}

function Details() {
  const [v, setV] = useState({ first: "", last: "", email: "", phone: "" });
  const [err, setErr] = useState({});
  const { st, run } = useAccountAction();
  const submit = (e) => { e.preventDefault(); const x = {}; if (!isEmail(v.email)) x.email = "Enter a valid email."; setErr(x); if (!Object.keys(x).length) run("update", v); };
  return (
    <form noValidate onSubmit={submit} className="grid gap-6 sm:grid-cols-2" data-testid="account-details-form">
      {[["first", "First name"], ["last", "Last name"], ["email", "Email"], ["phone", "Phone"]].map(([k, l]) => <Field key={k} label={l} error={err[k]}><input className="field" value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} aria-invalid={!!err[k]} data-testid={`details-${k}-input`} /></Field>)}
      <div className="sm:col-span-2"><button type="submit" disabled={st.s === "loading"} className="btn-solid" data-testid="details-save-button">{st.s === "loading" ? "Saving…" : "Save changes"}</button>{st.s === "offline" && <OfflineNotice t={st.t} />}</div>
    </form>
  );
}

function Overview({ go }) {
  const { wishlist } = useShop();
  const tiles = [["My orders", "orders", Package, "Track and review orders"], ["Addresses", "addresses", MapPin, "Manage delivery addresses"], ["Account info", "details", User, "Name, email, phone"]];
  return (
    <div className="grid gap-4 sm:grid-cols-2" data-testid="account-overview">
      {tiles.map(([t, k, I, s]) => <button key={k} type="button" onClick={() => go(k)} className="group flex items-start gap-4 border border-black/15 bg-white p-5 text-left transition-colors hover:border-[var(--cobalt)]" data-testid={`overview-tile-${k}`}><I size={20} className="text-[var(--cobalt)]" /><span><span className="block display-mid text-xl">{t}</span><span className="text-sm text-black/60">{s}</span></span></button>)}
      <Link to="/wishlist" className="flex items-start gap-4 border border-black/15 bg-white p-5 transition-colors hover:border-[var(--cobalt)]" data-testid="overview-tile-wishlist"><Heart size={20} className="text-[var(--cobalt)]" /><span><span className="block display-mid text-xl">Wishlist ({wishlist.length})</span><span className="text-sm text-black/60">Saved pieces on this device</span></span></Link>
    </div>
  );
}

export function AccountDashboard() {
  usePageMeta("My account");
  const [params, setParams] = useSearchParams();
  const tab = params.get("tab") || "overview";
  const go = (k) => setParams(k === "overview" ? {} : { tab: k }, { replace: true });
  return (
    <section className="min-h-screen bg-[var(--paper)] wrap pt-28 pb-24 md:pt-32" data-testid="account-dashboard">
      <p className="label text-black/55">/ Account</p>
      <h1 className="mt-3 display text-6xl md:text-8xl">My account</h1>
      <div className="mt-6 max-w-2xl"><PreviewBanner>Preview mode — customer accounts aren’t connected yet, so no personal data or real orders are shown. <Link to="/account/login" className="underline">Sign in</Link> · <Link to="/account/register" className="underline">Create account</Link></PreviewBanner></div>
      <div className="mt-10 grid gap-10 md:grid-cols-12">
        <nav className="flex gap-2 overflow-x-auto md:col-span-3 md:flex-col md:gap-0 md:border-t md:border-black/15" aria-label="Account" data-lenis-prevent>
          {TABS.map(([k, l]) => <button key={k} type="button" onClick={() => go(k)} aria-current={tab === k ? "page" : undefined} className={`h-11 shrink-0 px-4 text-left label transition-colors md:h-14 md:border-b md:border-black/15 md:px-0 ${tab === k ? "bg-[var(--ink)] text-white md:bg-transparent md:text-[var(--cobalt)]" : "border border-black/15 md:border-x-0 md:border-t-0 hover:text-[var(--cobalt)]"}`} data-testid={`account-tab-${k}`}>{l}</button>)}
          <Link to="/account/login" className="hidden h-14 items-center gap-2 label text-black/60 md:flex" data-testid="account-signout-link"><LogOut size={14} /> Sign out</Link>
        </nav>
        <div className="md:col-span-9">
          <h2 className="mb-6 display-mid text-3xl">{TABS.find((t) => t[0] === tab)?.[1]}</h2>
          {tab === "overview" && <Overview go={go} />}
          {tab === "orders" && <Orders />}
          {tab === "addresses" && <Addresses />}
          {tab === "details" && <Details />}
        </div>
      </div>
    </section>
  );
}

export const TIMELINE = ["Order placed", "Processing", "Shipped", "Out for delivery", "Delivered"];
export function Timeline({ testId = "order-timeline" }) {
  return (
    <ol className="relative border-l border-black/15 pl-6" data-testid={testId}>
      {TIMELINE.map((s) => <li key={s} className="relative pb-6 last:pb-0"><Circle size={12} className="absolute -left-[31px] top-1 bg-[var(--paper)] text-black/30" /><p className="display-mid text-xl text-black/40">{s}</p><p className="font-mono text-xs text-black/40">— awaiting connection</p></li>)}
    </ol>
  );
}

export function OrderDetail() {
  const { id } = useParams();
  usePageMeta("Order details");
  return (
    <section className="min-h-screen bg-[var(--paper)] wrap pt-28 pb-24 md:pt-32" data-testid="order-detail-page">
      <Link to="/account?tab=orders" className="label link-u">← My orders</Link>
      <h1 className="mt-4 display text-5xl md:text-7xl">Order {id === "preview" ? "#————" : id}</h1>
      <div className="mt-6 max-w-2xl"><PreviewBanner>Layout preview — no real order data. Status, items and totals will come from Shopify once connected.</PreviewBanner></div>
      <div className="mt-10 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5"><p className="label mb-5 text-black/55">Status</p><Timeline /></div>
        <div className="space-y-6 md:col-span-6 md:col-start-7">
          <div><p className="label mb-3 text-black/55">Items</p><div className="border border-dashed border-black/20 p-6 text-sm text-black/60">Item list placeholder</div></div>
          <dl className="border-t border-black/15">{[["Subtotal", "—"], ["Shipping", "—"], ["Taxes", "—"], ["Total", "—"]].map(([k, val]) => <div key={k} className="flex justify-between border-b border-black/15 py-3"><dt className="label text-black/55">{k}</dt><dd className="font-mono">{val}</dd></div>)}</dl>
          <div className="flex flex-wrap gap-3"><Link to="/track-order" className="btn-solid" data-testid="order-track-link">Track order</Link><Link to="/returns" className="btn-ghost" data-testid="order-return-link">Start a return</Link><Link to="/contact" className="btn-ghost">Get help</Link></div>
          <p className="flex items-center gap-2 text-xs text-black/50"><Check size={12} /> Shopify equivalent: customer order page (order.fulfillments, order.line_items).</p>
        </div>
      </div>
    </section>
  );
}
