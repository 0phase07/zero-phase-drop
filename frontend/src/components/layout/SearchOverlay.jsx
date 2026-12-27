import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useShop } from "@/store/ShopContext";
import { products } from "@/data/products";
import { ProductVisual } from "@/graphics/ProductVisual";
import { useLenisLock } from "@/motion/useLenisLock";

export const searchProducts = (q) => {
  const s = q.trim().toLowerCase();
  if (!s) return [];
  return products.filter((p) => [p.title, p.type, p.category, ...p.collections].join(" ").toLowerCase().includes(s));
};

export function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useShop();
  const [q, setQ] = useState("");
  const nav = useNavigate();
  const results = useMemo(() => searchProducts(q), [q]);
  useLenisLock(searchOpen);
  const close = () => setSearchOpen(false);
  const submit = (e) => { e.preventDefault(); close(); nav(`/search?q=${encodeURIComponent(q)}`); };
  return (
    <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
      <DialogContent className="top-0 left-0 max-w-none translate-x-0 translate-y-0 w-full h-[100dvh] sm:rounded-none border-0 bg-[var(--ink)] text-white p-0 flex flex-col gap-0 [&>button]:text-white [&>button]:top-6 [&>button]:right-6" data-testid="search-overlay">
        <div className="wrap pt-16 md:pt-20">
          <DialogTitle className="label text-[var(--cobalt)]">/ Search 0PHASE</DialogTitle>
          <DialogDescription className="sr-only">Search products by name, type or collection</DialogDescription>
          <form onSubmit={submit} className="mt-4">
            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="TYPE TO SEARCH" aria-label="Search" className="w-full bg-transparent border-b border-white/25 pb-3 display text-5xl md:text-8xl outline-none placeholder:text-white/25 focus:border-[var(--cobalt)]" data-testid="search-overlay-input" />
          </form>
        </div>
        <div className="wrap flex-1 overflow-y-auto py-8" data-lenis-prevent>
          {!q && (
            <div className="flex flex-wrap gap-2">
              {["Hoodie", "Trousers", "Jacket", "Cap", "Signal", "Core"].map((t) => <button key={t} type="button" onClick={() => setQ(t)} className="h-10 px-4 border border-white/20 label hover:bg-[var(--cobalt)] hover:border-[var(--cobalt)]" data-testid={`search-suggestion-${t.toLowerCase()}`}>{t}</button>)}
            </div>
          )}
          {q && results.length === 0 && <p className="text-white/70" data-testid="search-overlay-empty">No pieces match “{q}”.</p>}
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {results.map((p) => (
              <li key={p.handle}>
                <Link to={`/products/${p.handle}`} onClick={close} className="group block" data-testid={`search-result-${p.handle}`}>
                  <div className="aspect-[4/5] overflow-hidden"><div className="h-full transition-transform duration-700 group-hover:scale-105"><ProductVisual product={p} showLabel={false} /></div></div>
                  <p className="mt-3 display-mid text-lg">{p.title}</p>
                  <p className="label text-white/55">{p.type}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </DialogContent>
    </Dialog>
  );
}
