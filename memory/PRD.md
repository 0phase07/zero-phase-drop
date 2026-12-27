# 0PHASE — PRD

## Original problem statement
"0PHASE — THE NEXT GENERATION DIGITAL STREETWEAR EXPERIENCE": an extraordinary, experimental, premium streetwear e-commerce flagship for 0PHASE — editorial typography-first design (Boring Collection posters, GLYTCH interactive campaign), immersive 2.5D/3D campaign, advanced motion, complete storefront (shop, collections, PDP, cart, wishlist, search, size guide, virtual try-on UI, returns, tracking, FAQ, contact, policies), placeholder content only (no invented products/prices/reviews/policies), Shopify-migration-ready architecture + migration doc, polished mobile. Full brief in the first conversation message.

## User choices
- Virtual try-on: interface only, clearly marked not connected
- Form submissions: saved in a small database
- Logo: use the client's exact 0PHASE wordmark from the screenshots (not recreated)
- GitHub: user will use Emergent's "Save to GitHub" button

## Architecture
- React 19 (CRA/CRACO) + Tailwind + framer-motion + Lenis + three/@react-three/fiber; data in `src/data/*`, sections in `src/sections/home/*`
- FastAPI + MongoDB only for forms: /api/newsletter, /api/contact, /api/returns, /api/admin/submissions (X-Admin-Token)
- Docs: README.md, docs/SHOPIFY_MIGRATION.md

## Implemented (2026-12-27)
- Loader (0 → 0PHASE wordmark entrance + counter), page curtain transitions, Lenis smooth scroll, reduced-motion support
- Hero: 3 switchable campaigns (bg, cutout model, headline, statement, number, CTA), outlined wordmark behind model, orbit, pointer parallax/tilt, scroll separation
- 12 more home sections: marquee+drop intro, scroll outline→fill manifesto, featured bento, sticky 3D "eye" chamber (R3F, fallback), category list w/ cursor preview, blueprint philosophy, pinned horizontal gallery (mobile snap), quality counters, halftone poster banner, community + honest reviews empty state, newsletter
- Store: shop/collections w/ filters (category, size, stock) + sort, product cards (hover swap, quick add, wishlist, sold-out/limited states), PDP (gallery, zoom, lightbox, sizes, size guide modal cm/in, qty, add/buy now, accordions, try-on modal, related, recently viewed), cart drawer + cart page, discount field (validated by Shopify note), checkout notice (not connected), search overlay + page, wishlist
- Pages: About, Manifesto, Size guide, FAQ, Contact, Shipping, Returns (form), Track order (honest not-connected), Privacy, Terms, Account, 404
- First-order offer pill

## Not connected / placeholders
Shopify checkout & payments, try-on provider, order tracking, reviews app, email sending, customer accounts. All product names/prices/images/policies are placeholders. Campaign models are AI-generated placeholders.

## Backlog
- P0: user uploads real products/photos/logo → swap data; Shopify theme build per migration doc
- P1: connect try-on provider; real social feed; GLB garment models
- P2: sound design toggle, lookbook detail pages, multi-currency
