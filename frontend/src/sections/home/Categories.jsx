import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { categories, products } from "@/data/products";
import { Garment } from "@/graphics/Garment";
import { pad2 } from "@/lib/format";

export function Categories() {
  const [hover, setHover] = useState(null);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 25 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 25 });
  const move = (e) => { const r = e.currentTarget.getBoundingClientRect(); x.set(e.clientX - r.left); y.set(e.clientY - r.top); };
  return (
    <section data-testid="section-categories" className="relative bg-[var(--paper)] text-[var(--ink)] py-24 md:py-36" onPointerMove={move}>
      <div className="wrap mb-10 flex justify-between label text-black/55"><span>/06 — Shop by category</span><span>{pad2(categories.length)} archives</span></div>
      <ul className="border-t border-black/15">
        {categories.map((c, i) => {
          const n = products.filter((p) => p.category === c.id).length;
          return (
            <li key={c.id} className="border-b border-black/15">
              <Link to={`/drop?category=${c.id}`} onMouseEnter={() => setHover(c)} onMouseLeave={() => setHover(null)} className="group wrap flex items-center justify-between py-4 md:py-6 transition-colors duration-300 hover:bg-[var(--cobalt)] hover:text-white" data-testid={`category-link-${c.id}`}>
                <span className="flex items-baseline gap-4 md:gap-8">
                  <span className="font-mono text-xs md:text-sm">{pad2(i + 1)}</span>
                  <span className="display text-[13vw] md:text-[8vw] transition-[letter-spacing] duration-500 group-hover:tracking-[-0.02em]">{c.label}</span>
                </span>
                <span className="flex items-center gap-3 label"><span className="hidden sm:inline">{pad2(n)} pieces</span><ArrowUpRight size={22} className="transition-transform duration-300 group-hover:rotate-45" /></span>
              </Link>
            </li>
          );
        })}
      </ul>
      <motion.div className="pointer-events-none absolute left-0 top-0 z-10 hidden h-64 w-52 md:block" style={{ x, y, translateX: "-50%", translateY: "-50%" }} animate={{ opacity: hover ? 1 : 0, scale: hover ? 1 : 0.6, rotate: hover ? -6 : 0 }} transition={{ duration: 0.4 }} aria-hidden="true">
        <div className="grid h-full w-full place-items-center bg-[var(--ink)]">{hover && <Garment type={hover.silhouette} className="h-3/4 w-3/4" />}</div>
      </motion.div>
    </section>
  );
}
