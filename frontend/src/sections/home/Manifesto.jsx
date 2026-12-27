import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

function Line({ text, progress, from, to, fillRange, className = "" }) {
  const x = useTransform(progress, [0, 1], [from, to]);
  const clip = useTransform(progress, fillRange, ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]);
  return (
    <motion.div style={{ x }} className={`relative whitespace-nowrap ${className}`}>
      <span className="outline-white block">{text}</span>
      <motion.span aria-hidden="true" style={{ clipPath: clip }} className="absolute inset-0 block text-white">{text}</motion.span>
    </motion.div>
  );
}

export function Manifesto() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  return (
    <section ref={ref} data-testid="section-manifesto" className="relative overflow-hidden bg-[var(--ink)] py-28 text-white md:py-44">
      <div className="wrap mb-12 flex justify-between label text-white/60"><span>/03 — Manifesto</span><span className="text-[var(--cobalt)]">Read slowly</span></div>
      <h2 className="sr-only">Nothing stays the same.</h2>
      <div className="display text-[24vw] md:text-[17vw]" aria-hidden="true">
        <Line text="NOTHING —" progress={scrollYProgress} from="8%" to="-22%" fillRange={[0.15, 0.4]} />
        <Line text="STAYS THE" progress={scrollYProgress} from="-30%" to="4%" fillRange={[0.25, 0.5]} className="text-[var(--cobalt)]" />
        <Line text="SAME. ZERO" progress={scrollYProgress} from="2%" to="-34%" fillRange={[0.35, 0.6]} />
      </div>
      <div className="wrap mt-16 grid gap-8 md:grid-cols-12">
        <p className="md:col-span-5 md:col-start-7 text-lg leading-relaxed text-white/75">[Manifesto paragraph placeholder — the belief behind 0PHASE in the brand’s own words. Replace before launch.]</p>
      </div>
    </section>
  );
}
