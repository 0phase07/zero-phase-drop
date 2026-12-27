# 0PHASE → Shopify migration guide

A React app **cannot be uploaded as a Shopify theme**. The plan is to rebuild this prototype as an Online Store 2.0 theme (Liquid + JSON templates), reusing its design tokens, CSS, SVG graphics and motion logic, while Shopify keeps native products, variants, inventory, cart and checkout.

Recommended start: duplicate **Dawn** (keeps native cart/checkout/customer logic), then replace its sections with the ones below.

---

## 1. Design system → theme assets
| Prototype | Shopify |
|---|---|
| `src/index.css` `:root` tokens (`--cobalt #3170F5`, `--ink`, `--off`, `--silver`, fonts, `--pad`) | `assets/0phase-base.css`; expose colours in `config/settings_schema.json` (`color` settings) and print them as CSS vars in `layout/theme.liquid` |
| `.display`, `.display-cond`, `.display-mid`, `.label`, `.outline-*`, `.halftone*`, `.poster-grad`, `.grain`, `.btn-*`, `.field` | same class names in `assets/0phase-base.css` (Tailwind `@apply` must be expanded to plain CSS, or compile Tailwind into the asset) |
| Google Fonts: Archivo (wdth 62–125, wght 400–900), Instrument Sans, JetBrains Mono | `<link>` in `theme.liquid`, or upload font files to `assets/` with `@font-face` |
| Logo PNGs (`public/brand`) | Upload to Files; `settings.logo` image picker in header section |

## 2. Layout & global UI
| Component | Shopify file | Notes |
|---|---|---|
| `Header.jsx` | `sections/header.liquid` (in `sections/header-group.json`) | `linklists.main-menu` for nav; `cart.item_count` for badge; `routes.search_url`, `routes.account_url` |
| `MobileMenu.jsx` | `snippets/menu-drawer.liquid` + `assets/menu-drawer.js` | open/close via class toggle; clip-path animation in CSS |
| `Footer.jsx` | `sections/footer.liquid` (footer-group) | menus from `linklists`; payment icons via `shop.enabled_payment_types` + `payment_type_svg_tag` |
| `CartDrawer.jsx` | `sections/cart-drawer.liquid` + `snippets/cart-drawer.liquid` | use Dawn’s `cart-drawer` web component; update via **Cart AJAX API** (`/cart/add.js`, `/cart/change.js`, Section Rendering API) |
| `DiscountField` | Native: discount entered at checkout, or `/discount/CODE` link | Do not validate codes client-side |
| `CheckoutNotice` → **Checkout button** | `<button name="checkout">` inside `<form action="{{ routes.cart_url }}" method="post">` | native Shopify checkout |
| `SearchOverlay.jsx` | `snippets/predictive-search.liquid` + Dawn `predictive-search.js` | `/search/suggest.json` |
| `Loader.jsx` | `snippets/loader.liquid` + small JS (sessionStorage gate) | keep reduced-motion skip |
| `OfferPill.jsx` | `sections/offer-popup.liquid` (or Shopify Forms / Klaviyo popup) | |
| `PageHero.jsx` | `sections/page-hero.liquid` | settings: index, label, line 1, line 2, intro, dark toggle |

## 3. Homepage (`templates/index.json`) — one section per file
| # | Prototype section | Liquid section | Settings / blocks |
|---|---|---|---|
| 1 | `Hero.jsx` | `campaign-hero.liquid` | **blocks: campaign** (image, bg colour, fg colour, accent, line 1, line 2, statement, description, code, CTA label, CTA url). JS: selector switching + pointer parallax (`assets/campaign-hero.js`) |
| 2 | `DropIntro.jsx` | `drop-intro.liquid` + `marquee` snippet | marquee items as blocks; spec rows as blocks |
| 3 | `Manifesto.jsx` | `manifesto-lines.liquid` | blocks: line text, direction; scroll-fill JS |
| 4 | `Featured.jsx` | `featured-collection.liquid` | `collection` picker; loops `collection.products` into `snippets/card-product.liquid` |
| 5 | `Chamber.jsx` + `Scene3D.jsx` | `campaign-chamber.liquid` + `assets/chamber-3d.js` (three.js module) | blocks: chapter title/text; optional `model_url` (GLB uploaded to Files) |
| 6 | `Categories.jsx` | `category-list.liquid` | blocks: collection picker + silhouette select |
| 7 | `Philosophy.jsx` | `philosophy-split.liquid` | inline SVG snippet `blueprint.liquid` |
| 8 | `Gallery.jsx` | `campaign-gallery.liquid` | blocks: image / colour / caption; horizontal pin JS |
| 9 | `Quality.jsx` | `material-pillars.liquid` | blocks: title, text |
| 10 | `PosterBanner.jsx` | `poster-banner.liquid` | image, headline lines, statement, collection link |
| 11 | `Community.jsx` | `community.liquid` | blocks: image; social links from `settings` |
| 12 | `Newsletter.jsx` | `newsletter.liquid` | `{% form 'customer' %}` with `contact[email]` + `contact[tags]=newsletter` |

## 4. Commerce templates
| Prototype | Shopify |
|---|---|
| `pages/Shop.jsx` (`/shop`) | `templates/collection.all.json` (or `/collections/all`) |
| `pages/Shop.jsx` (`/collections/:handle`) + `CollectionHero` | `templates/collection.json` → `main-collection-banner` + `main-collection-product-grid`; filters via **Search & Discovery** app (`collection.filters`), sort via `collection.sort_options` |
| `ProductCard.jsx` | `snippets/card-product.liquid` — `product.featured_media`, second image for hover, `product.variants` for size dots, `variant.available` for strike-through, quick-add form posting `id={{ variant.id }}` |
| `pages/Product.jsx` | `templates/product.json` → `main-product.liquid`: media gallery (`product.media`), variant picker (`product.options_with_values`), quantity, `{% form 'product' %}` add to cart, Buy-now = `shopify-payment-button` / dynamic checkout, collapsible tabs (blocks), `product-recommendations` section (Recommendations API) |
| Recently viewed | localStorage + `/products/{handle}.js` fetch (`snippets/recently-viewed.liquid`) |
| Wishlist | wishlist app (e.g. Wishlist Plus/Swym) or localStorage + `/products/{handle}.js` |
| `SizeGuide.jsx` | `snippets/size-guide-modal.liquid`; table values from a **metaobject** `size_guide` referenced by product metafield `custom.size_guide` |
| `TryOnPanel.jsx` + `lib/tryon.js` | `snippets/try-on.liquid` + app proxy / provider app. Keep the same states: idle → loading → result / not-connected / error |
| `pages/Cart.jsx` | `templates/cart.json` → `main-cart-items` + `main-cart-footer` |
| `pages/Search.jsx` | `templates/search.json` |

## 5. Data mapping
| `src/data/products.js` | Shopify |
|---|---|
| `handle`, `title`, `type`, `price` | `product.handle`, `product.title`, `product.type`, `product.price` |
| `variants[].id/title/availableForSale` | `product.variants[].id/title/available` (inventory-tracked) |
| `category` | product type or `custom.category` metafield |
| `collections` | collection membership |
| `images` | `product.media` |
| `silhouette`, `tone` | metafields `custom.silhouette`, `custom.tone` (used only when no image) |
| `productCopy.materials/care/fit` | metafields `custom.materials`, `custom.care`, `custom.fit` |
| `campaigns.js` | campaign-hero section blocks (or metaobject `campaign`) |
| `collections.js` (`lines`, `bg`, `fg`, `blurb`) | collection metafields `custom.headline_lines`, `custom.bg`, `custom.fg`; `collection.description` |
| `site.js` policies | Settings → Policies (`shop.policies`) / pages |
| `site.js` faq | `templates/page.faq.json` with collapsible blocks or metaobject `faq` |

## 6. Motion mapping (framer-motion → GSAP / CSS)
| Prototype | Theme equivalent |
|---|---|
| `MaskLines` (line-by-line masked reveal) | wrap each line in `overflow:hidden`; `gsap.from(lines,{yPercent:108,stagger:.09,duration:1.05,ease:"expo.out",scrollTrigger:{start:"top 85%",once:true}})` |
| `Letters` | SplitText (or manual spans) + same pattern |
| Manifesto outline→fill (`clipPath` scrubbed) | `ScrollTrigger` `scrub:true` tween `clipPath: inset(0 100% 0 0)` → `inset(0 0% 0 0)` |
| Hero scroll scale/separation (`useScroll`/`useTransform`) | `gsap.to(layer,{scale:1.45,yPercent:40,scrollTrigger:{trigger:hero,start:"top top",end:"bottom top",scrub:true}})` |
| Pointer parallax (springs) | `gsap.quickTo(el,"x",{duration:.8,ease:"power3"})` on `pointermove` |
| Gallery horizontal pin | `ScrollTrigger` `pin:true`, `scrub:true`, `x: -(track.scrollWidth - innerWidth)`; native snap scroll on mobile |
| Chamber sticky steps | CSS `position:sticky` + `ScrollTrigger` `onUpdate` → step index |
| Lenis | `assets/lenis.min.js`, `lenis.on('scroll', ScrollTrigger.update)` |
| Marquee, orbit dot, blink | pure CSS keyframes / SVG `animateMotion` (copy as-is) |
| `prefers-reduced-motion` | `gsap.matchMedia()` with `(prefers-reduced-motion: no-preference)` |

## 7. Forms (replace the FastAPI backend)
| Prototype endpoint | Shopify native |
|---|---|
| `POST /api/newsletter` | `{% form 'customer' %}` (creates subscribed customer) — or Klaviyo |
| `POST /api/contact` | `{% form 'contact' %}` on `templates/page.contact.json` |
| `POST /api/returns` | Shopify **self-serve returns** (customer accounts) or a returns app (Loop, ReturnGO); keep the same fields |
| Order tracking | customer order status page / tracking app (e.g. AfterShip) |

## 8. Pages added in the refinement round
| Prototype | Shopify |
|---|---|
| `/` Home (Hero → Manifesto → Brand CTA → Drop intro + Featured → Lookbook gallery → Campaigns CTA → Newsletter) | `templates/index.json` |
| `/brand` (`pages/BrandCampaigns.jsx → Brand`) | `templates/page.brand.json` reusing manifesto, philosophy, chamber, material, community sections |
| `/drop` (`pages/Shop.jsx`) | `templates/collection.json` for the drop collection (or `collection.all`), collection tabs = `linklists`, category chips = Search & Discovery filters |
| `/campaigns` (`Lookbook` per campaign) | `templates/page.campaigns.json` → `sections/lookbook.liquid` (blocks: image, colours, headline, statement, collection picker for “shop the look”) |
| `/journal`, `/journal/:slug` (`data/journal.js`) | Blog **journal** → `templates/blog.json` + `templates/article.json` |
| `/account/login`, `/register`, `/verify`, `/forgot`, `/reset` (`pages/account/Auth.jsx`, service in `lib/account.js`) | New **Customer Accounts** (hosted login + email OTP handled by Shopify) or classic `templates/customers/login.liquid`, `register.liquid`, `reset_password.liquid`, `activate_account.liquid` |
| `/account`, `/account/orders/:id` (`pages/account/Dashboard.jsx`) | `customers/account.liquid`, `customers/addresses.liquid` (`{% form 'customer_address' %}`), `customers/order.liquid` (`order.fulfillments` for the timeline) |
| `/checkout` + `/order/confirmed` (`pages/Checkout.jsx`) | **Replace entirely** with Shopify native checkout (`/checkout`) and the order status / Thank-you page (customise via Checkout Extensibility). The prototype collects no payment data and creates no order. |
| `/track-order`, `/where-is-my-order` | order status page link / tracking app; timeline = `snippets/order-timeline.liquid` |
| `/policies/exchange`, `/policies/cancellation`, shipping, returns, privacy, terms | Settings → Policies + `templates/page.policy.json` |
| `Chatbot.jsx` (rule-based shortcuts, no AI) | `snippets/support-widget.liquid` or Shopify Inbox / helpdesk app; connect AI via your backend only |
| `/launch` (`pages/Launch.jsx`, `config/launch.js`) | `templates/password.liquid` + `sections/launch-countdown.liquid`. Countdown target `2027-01-07T19:00:00+05:30`. **Removing the password page at launch is a manual step** (Online Store → Preferences) — the countdown does not publish the store. |

## 9. Migration checklist
1. Duplicate Dawn → add `0phase-base.css`, fonts, settings.
2. Build header/footer/cart drawer; verify native cart + checkout.
3. Build `card-product` + collection + product templates; create metafields/metaobjects (§5).
4. Port homepage sections in order (§3); add GSAP + ScrollTrigger + Lenis (§6).
5. Replace forms (§7); remove the FastAPI backend.
6. Upload real assets, set prices/inventory in Shopify admin, write policies.
7. Test 390 / 768 / 1440 px, reduced motion, keyboard, Lighthouse.
