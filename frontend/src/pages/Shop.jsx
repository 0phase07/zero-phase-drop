import { useMemo } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { products, categories, isSoldOut } from "@/data/products";
import { collections, getCollection } from "@/data/collections";
import { sizes } from "@/data/site";
import { ProductCard } from "@/components/product/ProductCard";
import { PageHero } from "@/components/layout/PageHero";
import { MaskLines } from "@/motion/Reveal";
import { usePageMeta } from "@/lib/usePageMeta";
import { pad2 } from "@/lib/format";

const SORTS = [
  ["featured", "Featured"], ["new", "Newest"], ["az", "Name A–Z"], ["za", "Name Z–A"], ["price-asc", "Price low–high"], ["price-desc", "Price high–low"],
];
const byPrice = (dir) => (a, b) => (a.price == null) - (b.price == null) || dir * ((a.price ?? 0) - (b.price ?? 0));

function Chip({ on, onClick, children, testId }) {
  return <button type="button" aria-pressed={on} onClick={onClick} className={`h-10 shrink-0 border px-4 label transition-colors duration-200 ${on ? "border-[var(--ink)] bg-[var(--ink)] text-white" : "border-black/20 hover:border-[var(--cobalt)] hover:text-[var(--cobalt)]"}`} data-testid={testId}>{children}</button>;
}

function CollectionHero({ c }) {
  return (
    <section className="relative overflow-hidden pt-28 pb-12 md:pt-36 md:pb-16 wrap" style={{ background: c.bg, color: c.fg }} data-testid="collection-hero">
      <div className="halftone absolute inset-0 opacity-25" style={{ WebkitMaskImage: "linear-gradient(0deg,#000,transparent 70%)", maskImage: "linear-gradient(0deg,#000,transparent 70%)" }} />
      <div className="relative mb-8 flex justify-between label"><span>/ Collection — {c.code}</span><span>{collections.map((x) => <Link key={x.handle} to={`/collections/${x.handle}`} className={`ml-4 link-u ${x.handle === c.handle ? "underline" : "opacity-70"}`} data-testid={`collection-tab-${x.handle}`}>{x.title}</Link>)}</span></div>
      <MaskLines key={c.handle} as="h1" animateNow lines={c.lines} className="relative display text-[16vw] md:text-[14vw]" lineClassName={(i) => (i === 1 ? "pl-[10vw]" : "")} />
      <p className="relative mt-8 max-w-md opacity-85">{c.blurb}</p>
    </section>
  );
}

export default function Shop() {
  const { handle } = useParams();
  const [params, setParams] = useSearchParams();
  const collection = handle ? getCollection(handle) : null;
  const cat = params.get("category") || "all";
  const size = params.get("size") || "";
  const stock = params.get("stock") === "1";
  const sort = params.get("sort") || "featured";
  usePageMeta(collection ? collection.title : "Shop all", "Shop 0PHASE streetwear.");

  const set = (k, v) => { const p = new URLSearchParams(params); if (v) p.set(k, v); else p.delete(k); setParams(p, { replace: true }); };
  const list = useMemo(() => {
    let l = collection ? products.filter((p) => p.collections.includes(collection.handle)) : products.slice();
    if (cat !== "all") l = l.filter((p) => p.category === cat);
    if (size) l = l.filter((p) => p.variants.some((v) => v.id === size && v.availableForSale));
    if (stock) l = l.filter((p) => !isSoldOut(p));
    const s = { new: (a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0), az: (a, b) => a.title.localeCompare(b.title), za: (a, b) => b.title.localeCompare(a.title), "price-asc": byPrice(1), "price-desc": byPrice(-1) }[sort];
    return s ? l.sort(s) : l;
  }, [collection, cat, size, stock, sort]);

  if (handle && !collection) return <PageHero index="404" label="Collection" lines={["NOT", "FOUND"]} intro="This collection does not exist (yet)." />;
  return (
    <>
      {collection ? <CollectionHero c={collection} /> : <PageHero index="01" label="Shop all" lines={["SHOP", "ALL"]} intro="Every piece, every phase. Product names, prices and images are placeholders until the catalogue is connected." />}
      <section className="sticky top-16 md:top-[76px] z-30 border-y border-black/10 bg-[#efeee9]/95 backdrop-blur wrap py-3" data-testid="shop-toolbar">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1" data-lenis-prevent>
            <Chip on={cat === "all"} onClick={() => set("category", "")} testId="filter-category-all">All</Chip>
            {categories.map((c) => <Chip key={c.id} on={cat === c.id} onClick={() => set("category", c.id)} testId={`filter-category-${c.id}`}>{c.label}</Chip>)}
            <span className="mx-1 w-px shrink-0 bg-black/15" />
            {sizes.map((s) => <Chip key={s} on={size === s} onClick={() => set("size", size === s ? "" : s)} testId={`filter-size-${s}`}>{s}</Chip>)}
            <Chip on={stock} onClick={() => set("stock", stock ? "" : "1")} testId="filter-in-stock">In stock</Chip>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="label text-black/55" data-testid="shop-result-count">{pad2(list.length)} results</span>
            <label className="flex items-center gap-2 label"><span className="text-black/55">Sort</span>
              <select value={sort} onChange={(e) => set("sort", e.target.value === "featured" ? "" : e.target.value)} className="h-10 border border-black/20 bg-transparent px-3 label outline-none focus:border-[var(--cobalt)]" data-testid="shop-sort-select">{SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
            </label>
          </div>
        </div>
      </section>
      <section className="bg-[var(--off)] wrap py-12 md:py-16">
        {list.length === 0 ? (
          <div className="py-20" data-testid="shop-empty-state">
            <p className="display text-6xl md:text-8xl outline-ink">NOTHING.</p>
            <p className="mt-4 text-black/70">No pieces match these filters.</p>
            <button type="button" onClick={() => setParams({}, { replace: true })} className="btn-solid mt-8" data-testid="shop-clear-filters">Clear filters</button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-3 gap-y-12 md:grid-cols-3 md:gap-x-5 xl:grid-cols-4">{list.map((p, i) => <ProductCard key={p.handle} product={p} index={i} />)}</div>
        )}
      </section>
    </>
  );
}
