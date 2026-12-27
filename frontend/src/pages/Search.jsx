import { useSearchParams } from "react-router-dom";
import { PageHero } from "@/components/layout/PageHero";
import { ProductCard } from "@/components/product/ProductCard";
import { searchProducts } from "@/components/layout/SearchOverlay";
import { usePageMeta } from "@/lib/usePageMeta";

export default function Search() {
  usePageMeta("Search");
  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";
  const results = searchProducts(q);
  return (
    <>
      <PageHero index="14" label="Search" lines={["SEARCH", "PHASE"]}>
        <input value={q} onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })} placeholder="Search pieces, types, collections" aria-label="Search" className="field !h-16 !text-2xl md:!text-3xl" data-testid="search-page-input" />
      </PageHero>
      <section className="bg-[var(--off)] wrap pb-24">
        <p className="label mb-8 text-black/55" data-testid="search-page-count">{q ? `${results.length} results for “${q}”` : "Start typing to search"}</p>
        {q && results.length === 0 && <p className="display text-5xl md:text-7xl outline-ink" data-testid="search-page-empty">NO MATCH.</p>}
        <div className="grid grid-cols-2 gap-x-3 gap-y-12 md:grid-cols-4 md:gap-x-5">{results.map((p, i) => <ProductCard key={p.handle} product={p} index={i} />)}</div>
      </section>
    </>
  );
}
