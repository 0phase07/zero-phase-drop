import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { MaskLines } from "@/motion/Reveal";

export function Featured() {
  const [a, b, c, d, e] = products;
  return (
    <section data-testid="section-featured" className="bg-[var(--off)] wrap py-24 md:py-36">
      <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="label mb-6 text-black/55">/04 — Selected pieces</p>
          <MaskLines lines={["SELECTED", "PIECES"]} className="display text-[14vw] md:text-[8.5vw] text-[var(--ink)]" lineClassName={(i) => (i === 1 ? "text-[var(--cobalt)]" : "")} />
        </div>
        <Link to="/shop" className="group inline-flex items-center gap-3 label-sm font-semibold link-u self-start md:self-end" data-testid="featured-shop-all-link">Shop all ({products.length}) <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></Link>
      </div>
      <div className="grid gap-x-5 gap-y-14 md:grid-cols-12">
        <div className="md:col-span-7"><ProductCard product={a} index={0} large /></div>
        <div className="md:col-span-5 md:pt-40"><ProductCard product={b} index={1} /></div>
        {[c, d, e].map((p, i) => <div key={p.handle} className="md:col-span-4"><ProductCard product={p} index={i + 2} /></div>)}
      </div>
    </section>
  );
}
