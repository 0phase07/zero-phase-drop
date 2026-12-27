import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Ruler, Sparkles, Truck, RotateCcw, ShieldCheck, Maximize2 } from "lucide-react";
import { getProduct, isSoldOut, related, productCopy, products } from "@/data/products";
import { getCollection } from "@/data/collections";
import { useShop } from "@/store/ShopContext";
import { ProductVisual } from "@/graphics/ProductVisual";
import { QtyStepper } from "@/components/product/QtyStepper";
import { WishButton, ProductCard } from "@/components/product/ProductCard";
import { SizeGuideContent } from "@/components/product/SizeGuide";
import { TryOnPanel } from "@/components/product/TryOnPanel";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { PageHero } from "@/components/layout/PageHero";
import { policies } from "@/data/site";
import { formatPrice } from "@/lib/format";
import { usePageMeta } from "@/lib/usePageMeta";

function Gallery({ p }) {
  const views = Math.max(2, p.images.length);
  const [v, setV] = useState(0);
  const [z, setZ] = useState(null);
  const [full, setFull] = useState(false);
  const move = (e) => { if (e.pointerType !== "mouse") return; const r = e.currentTarget.getBoundingClientRect(); setZ(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`); };
  const zoom = z ? { transform: "scale(1.9)", transformOrigin: z, transition: "transform .3s var(--ease-out)" } : { transition: "transform .4s var(--ease-out)" };
  return (
    <div className="flex flex-col-reverse gap-3 md:flex-row" data-testid="product-gallery">
      <div className="flex gap-3 md:flex-col">
        {Array.from({ length: views }, (_, i) => (
          <button key={i} type="button" onClick={() => setV(i)} aria-label={`View image ${i + 1}`} aria-pressed={v === i} className={`h-24 w-20 shrink-0 overflow-hidden transition-[outline-color,opacity] outline outline-2 outline-offset-2 ${v === i ? "outline-[var(--cobalt)]" : "outline-transparent opacity-70 hover:opacity-100"}`} data-testid={`product-thumb-${i}`}><ProductVisual product={p} view={i} showLabel={false} /></button>
        ))}
      </div>
      <div className="relative aspect-[4/5] flex-1 cursor-zoom-in overflow-hidden" onPointerMove={move} onPointerLeave={() => setZ(null)} onClick={() => setFull(true)} data-testid="product-main-image">
        <motion.div key={v} className="h-full w-full" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}><ProductVisual product={p} view={v} zoom={zoom} /></motion.div>
        <span className="pointer-events-none absolute bottom-3 left-3 grid h-9 w-9 place-items-center bg-white/90 text-[var(--ink)]"><Maximize2 size={15} /></span>
      </div>
      <Dialog open={full} onOpenChange={setFull}>
        <DialogContent className="max-w-[min(92vw,900px)] border-0 bg-[var(--ink)] p-0 sm:rounded-none [&>button]:z-10 [&>button]:bg-white [&>button]:p-1" data-testid="product-zoom-dialog">
          <DialogTitle className="sr-only">{p.title} — enlarged image</DialogTitle>
          <DialogDescription className="sr-only">Full-size product view</DialogDescription>
          <div className="aspect-[4/5] max-h-[88vh] w-full"><ProductVisual product={p} view={v} /></div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Buy({ p }) {
  const { addToCart } = useShop();
  const nav = useNavigate();
  const [size, setSize] = useState(p.variants.length === 1 && p.variants[0].availableForSale ? p.variants[0].id : "");
  const [qty, setQty] = useState(1);
  const [err, setErr] = useState("");
  const [guide, setGuide] = useState(false);
  const [tryon, setTryon] = useState(false);
  const soldOut = isSoldOut(p);
  const go = (buyNow) => {
    if (!size) return setErr("Select a size first.");
    setErr("");
    addToCart(p.handle, size, qty, !buyNow);
    if (buyNow) nav("/cart");
  };
  return (
    <div className="space-y-7">
      <div>
        <div className="mb-3 flex items-center justify-between"><span className="label">Size {size && <span className="text-[var(--cobalt)]">— {size}</span>}</span>
          <button type="button" onClick={() => setGuide(true)} className="inline-flex items-center gap-2 label link-u" data-testid="open-size-guide-button"><Ruler size={14} /> Size guide</button></div>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6" role="radiogroup" aria-label="Size">
          {p.variants.map((vr) => (
            <button key={vr.id} type="button" role="radio" aria-checked={size === vr.id} disabled={!vr.availableForSale} onClick={() => { setSize(vr.id); setErr(""); }} className={`h-12 border font-mono text-sm transition-colors ${size === vr.id ? "border-[var(--ink)] bg-[var(--ink)] text-white" : "border-black/20 hover:border-[var(--cobalt)]"} disabled:cursor-not-allowed disabled:line-through disabled:opacity-35 ${p.variants.length === 1 ? "col-span-3 sm:col-span-6" : ""}`} data-testid={`size-option-${vr.id}`}>{vr.title}</button>
          ))}
        </div>
        {err && <p role="alert" className="mt-2 text-sm text-[#d33]" data-testid="size-error">{err}</p>}
      </div>
      <div className="flex items-center gap-3">
        <QtyStepper value={qty} onChange={setQty} testId="pdp-qty" />
        <WishButton handle={p.handle} className="!h-12 !w-12 border border-black/20" />
      </div>
      {soldOut ? (
        <div className="space-y-2"><button type="button" disabled className="btn-solid w-full h-14" data-testid="pdp-sold-out-button">Sold out</button><p className="text-sm text-black/60">Back-in-stock alerts connect via Shopify apps — [placeholder].</p></div>
      ) : (
        <div className="grid gap-2 sm:grid-cols-2">
          <button type="button" onClick={() => go(false)} className="btn-solid h-14" data-testid="pdp-add-to-cart-button">Add to bag</button>
          <button type="button" onClick={() => go(true)} className="btn-cobalt h-14" data-testid="pdp-buy-now-button">Buy now</button>
        </div>
      )}
      <button type="button" onClick={() => setTryon(true)} className="group flex w-full items-center justify-between border border-black/15 px-4 py-4 transition-colors hover:border-[var(--cobalt)]" data-testid="open-tryon-button">
        <span className="flex items-center gap-3"><Sparkles size={18} className="text-[var(--cobalt)]" /><span className="text-left"><span className="block label-sm font-semibold">Virtual try-on</span><span className="block text-xs text-black/55">Interface ready · provider not connected</span></span></span>
        <span className="label text-[var(--cobalt)] transition-transform group-hover:translate-x-1">Open →</span>
      </button>
      <Dialog open={guide} onOpenChange={setGuide}>
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto border-0 bg-[var(--paper)] p-6 sm:rounded-none md:p-10" data-lenis-prevent data-testid="size-guide-modal">
          <DialogTitle className="display text-5xl">Size guide</DialogTitle>
          <DialogDescription className="label text-black/55">{p.title} · {p.type}</DialogDescription>
          <SizeGuideContent />
        </DialogContent>
      </Dialog>
      <Dialog open={tryon} onOpenChange={setTryon}>
        <DialogContent className="max-h-[92vh] max-w-4xl overflow-y-auto border-0 bg-[var(--ink)] p-6 text-white sm:rounded-none md:p-10 [&>button]:text-white" data-lenis-prevent data-testid="tryon-modal">
          <DialogTitle className="display text-5xl">Try it on</DialogTitle>
          <DialogDescription className="label text-white/55">Virtual try-on · integration-ready</DialogDescription>
          <TryOnPanel initialHandle={p.handle} />
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function Product() {
  const { handle } = useParams();
  const p = getProduct(handle);
  const { pushRecent, recent } = useShop();
  usePageMeta(p?.title || "Not found", p ? `${p.title} — ${p.type} by 0PHASE.` : undefined);
  useEffect(() => { if (p) pushRecent(p.handle); }, [p, pushRecent]);
  if (!p) return <PageHero index="404" label="Product" lines={["NOT", "FOUND"]} intro="This piece does not exist or has been removed." />;
  const col = getCollection(p.collections[0]);
  const recentList = recent.filter((h) => h !== p.handle).map((h) => products.find((x) => x.handle === h)).filter(Boolean).slice(0, 4);
  const acc = [["Description", productCopy.description], ["Materials", productCopy.materials], ["Fit", productCopy.fit], ["Care", productCopy.care], ["Shipping", policies.shipping.sections[0].p], ["Returns", policies.returns.sections[0].p]];

  return (
    <div className="bg-[var(--paper)]">
      <section className="wrap grid gap-10 pt-24 pb-20 md:grid-cols-12 md:pt-32" data-testid="product-detail">
        <div className="md:col-span-7"><Gallery p={p} /></div>
        <div className="md:col-span-5">
          <div className="md:sticky md:top-28 space-y-8">
            <nav className="label text-black/55" aria-label="Breadcrumb"><Link to="/drop" className="link-u">The Drop</Link> / {col && <Link to={`/collections/${col.handle}`} className="link-u">{col.title}</Link>} / {p.type}</nav>
            <div>
              <h1 className="display text-5xl md:text-6xl" data-testid="product-title">{p.title}</h1>
              <div className="mt-4 flex items-center justify-between"><span className="font-mono text-lg" data-testid="product-price">{formatPrice(p.price)}</span>
                <span className={`label ${isSoldOut(p) ? "text-[#d33]" : "text-[var(--cobalt)]"}`} data-testid="product-availability">{isSoldOut(p) ? "Sold out" : p.variants.some((v) => !v.availableForSale) ? "Limited sizes" : "Available"}</span></div>
            </div>
            <Buy p={p} />
            <ul className="grid grid-cols-3 border-y border-black/15 text-center">
              {[[Truck, "Shipping", "[Info TBA]"], [RotateCcw, "Returns", "[Policy TBA]"], [ShieldCheck, "Checkout", "Via Shopify"]].map(([I, t, s]) => <li key={t} className="flex flex-col items-center gap-1 border-r border-black/15 py-4 last:border-r-0"><I size={18} /><span className="label-sm font-semibold">{t}</span><span className="text-[11px] text-black/55">{s}</span></li>)}
            </ul>
            <Accordion type="single" collapsible defaultValue="Description" data-testid="product-accordion">
              {acc.map(([t, c]) => (
                <AccordionItem key={t} value={t} className="border-black/15">
                  <AccordionTrigger className="label-sm font-semibold hover:no-underline" data-testid={`product-accordion-${t.toLowerCase()}`}>{t}</AccordionTrigger>
                  <AccordionContent className="text-black/70">{c}{t === "Returns" && <> <Link to="/returns" className="underline">Start a return</Link></>}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
      <section className="wrap border-t border-black/15 py-14" data-testid="product-reviews">
        <div className="grid gap-4 md:grid-cols-12"><p className="label text-black/55 md:col-span-3">Reviews</p><p className="text-black/70 md:col-span-6">No reviews yet. Verified reviews appear here once a review app is connected.</p></div>
      </section>
      <section className="bg-[var(--off)] wrap py-20" data-testid="related-products">
        <h2 className="display text-5xl md:text-7xl mb-10">You may<br /><span className="text-[var(--cobalt)]">also want</span></h2>
        <div className="grid grid-cols-2 gap-x-3 gap-y-12 md:grid-cols-4 md:gap-x-5">{related(p).map((r, i) => <ProductCard key={r.handle} product={r} index={i} />)}</div>
      </section>
      {recentList.length > 0 && (
        <section className="bg-[var(--off)] wrap pb-24" data-testid="recently-viewed">
          <p className="label mb-6 text-black/55">Recently viewed</p>
          <div className="grid grid-cols-2 gap-x-3 gap-y-12 md:grid-cols-4 md:gap-x-5">{recentList.map((r, i) => <ProductCard key={r.handle} product={r} index={i} />)}</div>
        </section>
      )}
    </div>
  );
}
