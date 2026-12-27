import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Plus, Check } from "lucide-react";
import { useShop } from "@/store/ShopContext";
import { ProductVisual } from "@/graphics/ProductVisual";
import { isSoldOut } from "@/data/products";
import { formatPrice, pad2 } from "@/lib/format";

const EASE = [0.16, 1, 0.3, 1];

export function WishButton({ handle, className = "" }) {
  const { wishlist, toggleWish } = useShop();
  const on = wishlist.includes(handle);
  return (
    <button type="button" aria-pressed={on} aria-label={on ? "Remove from wishlist" : "Add to wishlist"} onClick={() => toggleWish(handle)} className={`grid h-10 w-10 place-items-center bg-white/90 text-[var(--ink)] backdrop-blur transition-[transform,background-color] duration-200 hover:bg-white active:scale-90 ${className}`} data-testid={`wishlist-toggle-${handle}`}>
      <motion.span key={String(on)} initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 15 }}>
        <Heart size={17} strokeWidth={1.7} fill={on ? "#3170F5" : "none"} color={on ? "#3170F5" : "currentColor"} />
      </motion.span>
    </button>
  );
}

function QuickAdd({ product, open, onDone }) {
  const { addToCart } = useShop();
  const [added, setAdded] = useState(null);
  const pick = (v) => {
    addToCart(product.handle, v.id, 1, false);
    setAdded(v.id);
    setTimeout(() => { setAdded(null); onDone?.(); }, 1100);
  };
  return (
    <div className={`absolute inset-x-0 bottom-0 z-10 bg-[var(--ink)] p-3 text-white transition-transform duration-500 [transition-timing-function:var(--ease-out)] ${open ? "translate-y-0" : "translate-y-full"}`} data-testid={`quick-add-panel-${product.handle}`}>
      <div className="mb-2 flex items-center justify-between"><p className="label text-white/60">{added ? "Added to bag" : "Select size"}</p><button type="button" onClick={onDone} aria-label="Close quick add" className="grid h-7 w-7 place-items-center hover:text-[var(--cobalt)]" data-testid={`quick-add-close-${product.handle}`}><Plus size={16} className="rotate-45" /></button></div>
      <div className="flex flex-wrap gap-1.5">
        {product.variants.map((v) => (
          <button key={v.id} type="button" disabled={!v.availableForSale} onClick={() => pick(v)} className={`h-9 min-w-[40px] px-2 font-mono text-xs border transition-colors ${added === v.id ? "bg-[var(--cobalt)] border-[var(--cobalt)]" : "border-white/25 hover:bg-white hover:text-[var(--ink)]"} disabled:line-through disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-white`} data-testid={`quick-add-${product.handle}-${v.id}`} aria-label={`Add size ${v.title}${v.availableForSale ? "" : " (sold out)"}`}>
            {added === v.id ? <Check size={14} className="mx-auto" /> : v.title}
          </button>
        ))}
      </div>
    </div>
  );
}

export function ProductCard({ product: p, index = 0, large = false, dark = false }) {
  const [hover, setHover] = useState(false);
  const [qa, setQa] = useState(false);
  const soldOut = isSoldOut(p);
  const partial = !soldOut && p.variants.some((v) => !v.availableForSale);
  return (
    <motion.article initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.9, ease: EASE, delay: (index % 4) * 0.06 }} className="group relative" data-testid={`product-card-${p.handle}`} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className={`relative overflow-hidden ${large ? "aspect-[4/5] md:aspect-[5/6]" : "aspect-[4/5]"}`}>
        <Link to={`/products/${p.handle}`} className="absolute inset-0 block" aria-label={p.title} data-testid={`product-card-link-${p.handle}`}>
          <div className="absolute inset-0 transition-transform duration-[1200ms] [transition-timing-function:var(--ease-out)] group-hover:scale-[1.04]"><ProductVisual product={p} view={0} /></div>
          <AnimatePresence>{hover && <motion.div className="absolute inset-0" initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.7, ease: EASE }}><ProductVisual product={p} view={1} /></motion.div>}</AnimatePresence>
        </Link>
        <div className="pointer-events-none absolute left-3 top-3 md:top-9 flex flex-col items-start gap-1.5">
          {soldOut && <span className="bg-[var(--ink)] px-2 py-1 label !text-[10px] text-white" data-testid={`badge-sold-out-${p.handle}`}>Sold out</span>}
          {!soldOut && p.isNew && <span className="bg-white px-2 py-1 label !text-[10px] text-[var(--cobalt)]">New</span>}
          {partial && <span className="bg-white/90 px-2 py-1 label !text-[10px] text-[var(--ink)]">Limited sizes</span>}
        </div>
        <WishButton handle={p.handle} className="absolute right-3 top-3 z-10" />
        {!soldOut && (
          <>
            {!qa && <button type="button" onClick={() => setQa(true)} aria-label="Quick add to bag" aria-expanded={qa} className="absolute bottom-3 right-3 z-20 inline-flex h-10 items-center gap-1.5 bg-[var(--cobalt)] px-3 label-sm font-semibold text-white transition-[transform,background-color] hover:bg-[var(--ink)] active:scale-90" data-testid={`quick-add-toggle-${p.handle}`}><Plus size={16} /><span className="hidden sm:inline">Add</span></button>}
            <QuickAdd product={p} open={qa} onDone={() => setQa(false)} />
          </>
        )}
      </div>
      <div className={`mt-3 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-3 ${dark ? "text-white" : ""}`}>
        <div className="min-w-0">
          <p className={`label ${dark ? "text-white/50" : "text-black/50"}`}>{pad2(index + 1)} — {p.type}</p>
          <Link to={`/products/${p.handle}`} className="mt-1 block display-mid text-base sm:text-xl md:text-2xl leading-none hover:text-[var(--cobalt)] transition-colors">{p.title}</Link>
          <div className="mt-2 flex flex-wrap gap-x-2 font-mono text-[11px]" aria-label="Available sizes">
            {p.variants.map((v) => <span key={v.id} className={v.availableForSale ? "" : "line-through opacity-35"}>{v.title}</span>)}
          </div>
        </div>
        <span className="shrink-0 font-mono text-sm" data-testid={`product-price-${p.handle}`}>{formatPrice(p.price)}</span>
      </div>
    </motion.article>
  );
}
