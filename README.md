# 0PHASE — Digital Flagship (prototype)

Experimental streetwear storefront prototype for **0PHASE**, built to be migrated into an existing Shopify store.

## Stack
- **Frontend:** React 19 (CRA + CRACO), Tailwind, framer-motion (reveals, scroll-linked motion), Lenis (smooth scroll), Three.js + React Three Fiber (3D chamber), shadcn/Radix primitives (dialogs, sheet, accordion).
- **Backend (optional, forms only):** FastAPI + MongoDB — stores newsletter, contact and return/exchange submissions. The storefront works without it (forms show an error state).

> Requested: Vite/TypeScript/GSAP. This environment ships CRA + framer-motion; every motion pattern is documented with its GSAP/ScrollTrigger equivalent in `docs/SHOPIFY_MIGRATION.md` §6 so the Liquid theme can use GSAP directly.

## Setup
```bash
# frontend
cd frontend && yarn install && yarn start        # needs REACT_APP_BACKEND_URL in frontend/.env
# backend (optional)
cd backend && pip install -r requirements.txt
uvicorn server:app --port 8001                   # needs MONGO_URL, DB_NAME, ADMIN_TOKEN in backend/.env
```

## Structure
```
frontend/
  public/brand/          0PHASE wordmark + mark (client logo, transparent PNG)  ← LOGO SLOT
  public/media/          campaign-model-0X.webp (AI-generated placeholders)     ← CAMPAIGN/MODEL SLOTS
  public/models/         (create) GLB/GLTF files for the 3D scene               ← 3D SLOT
  src/index.css          design tokens (colours, fonts, spacing) + component classes
  src/data/              ALL editable content — products, collections, campaigns, site (nav, policies, FAQ, size guide)
  src/store/             cart / wishlist / recently-viewed state (localStorage)
  src/lib/               api (forms), format, tryon (integration point), page meta
  src/motion/            Lenis, masked line reveals, letters, magnetic, marquee
  src/graphics/          Logo, garment SVG silhouettes, product image slot, orbit
  src/scene/             Scene3D (R3F) — brand mark "eye", rings, debris, GLB loader
  src/sections/home/     13 homepage sections (1 file = 1 future Shopify section)
  src/components/        layout (header, menu, footer, cart drawer, search, loader, offer), product, forms
  src/pages/             17 routes + account + 404
backend/server.py        /api/newsletter, /api/contact, /api/returns, /api/admin/submissions
docs/SHOPIFY_MIGRATION.md
```

## Routes
Main navigation: `/` Home · `/brand` The Brand · `/drop` The Drop · `/campaigns` Campaigns · `/journal` Journal (+ `/journal/:slug`)

Shopping: `/collections/:handle` · `/products/:handle` · `/cart` (bag) · `/checkout` (preview) · `/order/confirmed` · `/search` · `/wishlist`

Account (frontend only): `/account/login` · `/account/register` · `/account/verify` (OTP) · `/account/forgot` · `/account/reset` · `/account` (overview, orders, addresses, info) · `/account/orders/:id`

Support & policies: `/track-order` (`/where-is-my-order`) · `/returns` · `/shipping` · `/policies/exchange` · `/policies/cancellation` · `/privacy` · `/terms` · `/faq` · `/size-guide` · `/contact` · `/manifesto`

Launch: `/launch` — standalone countdown to **7 Jan 2027, 7:00 PM IST** (`src/config/launch.js`). Old `/shop` and `/about` redirect to `/drop` and `/brand`.

## Old routes (first build)
`/` · `/shop` · `/collections/:handle` · `/products/:handle` · `/about` · `/manifesto` · `/size-guide` · `/faq` · `/contact` · `/shipping` · `/returns` · `/track-order` · `/cart` · `/search` · `/wishlist` · `/account` · `/privacy` · `/terms`

## Replacing content
| What | Where |
|---|---|
| Logo | `public/brand/0phase-wordmark.png`, `0phase-mark.png`, `public/favicon.png` |
| Hero looks (image, colour, headline, CTA) | `src/data/campaigns.js` |
| Products, prices, sizes, stock, images | `src/data/products.js` (`price: null` → “Price TBA”; `images: []` → SVG placeholder) |
| Collections | `src/data/collections.js` |
| Policies, FAQ, size guide, social, payment methods | `src/data/site.js` |
| 3D model | `<Scene3D modelUrl="/models/x.glb" />` in `src/sections/home/Chamber.jsx` |

## Not connected (by design)
- **Customer accounts** — all screens built (login, sign-up, OTP, forgot/reset, dashboard, addresses, orders); `src/lib/account.js` returns “not connected”. Addresses save on-device only.
- **Checkout** — `/checkout` is a 5-step visual preview with a preview success page; it collects no card data and creates no order. Shopify native checkout replaces it.
- **Support chat** — `Chatbot.jsx` gives fixed shortcut answers and links; no AI is connected.
- **Checkout / payments** — Shopify checkout. The Checkout button explains this; no payment is taken.
- **Virtual try-on** — UI + `src/lib/tryon.js` integration point (`REACT_APP_TRYON_ENDPOINT`). No result is ever faked.
- **Order tracking** — validates input, then states tracking isn’t connected. No fake statuses.
- **Reviews** — empty state until a review app is installed.
- **Email delivery** — newsletter emails are stored; no welcome email is sent until Shopify Email / Klaviyo is connected.
- **Customer accounts** — Shopify customer accounts.

## Viewing form submissions
`GET /api/admin/submissions?kind=newsletter|contact|returns` with header `X-Admin-Token: <ADMIN_TOKEN>`.


## Cloudflare preview

This repository is the original 0PHASE storefront prototype. Its Cloudflare Pages preview is configured as `zero-phase-preview` with the frontend root at `/frontend`, build command `npm run build`, and output directory `build`.
