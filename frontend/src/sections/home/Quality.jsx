import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { MaskLines, FadeUp } from "@/motion/Reveal";

const PILLARS = [
  { t: "Fabric", p: "[Fabric composition and weight — placeholder until confirmed.]" },
  { t: "Construction", p: "[Seams, trims and hardware — placeholder.]" },
  { t: "Fit", p: "[Pattern and block development — placeholder.]" },
  { t: "Finish", p: "[Washes, prints and treatments — placeholder.]" },
];

function Counter({ to }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return undefined;
    const c = animate(0, to, { duration: 1.4, ease: [0.16, 1, 0.3, 1], onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{String(v).padStart(2, "0")}</span>;
}

export function Quality() {
  return (
    <section data-testid="section-quality" className="relative overflow-hidden bg-[var(--silver)] text-[var(--ink)] wrap py-24 md:py-36">
      <div className="halftone-ink absolute inset-0 opacity-40" style={{ WebkitMaskImage: "linear-gradient(90deg,#000,transparent 60%)", maskImage: "linear-gradient(90deg,#000,transparent 60%)" }} />
      <div className="relative grid gap-10 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="label mb-6 text-black/60">/09 — Quality & material</p>
          <MaskLines lines={["MATERIAL", "MATTERS."]} className="display text-[13.5vw] md:text-[7.4vw]" lineClassName={(i) => (i === 1 ? "text-[var(--cobalt)]" : "")} />
        </div>
        <FadeUp className="md:col-span-4 md:col-start-9 self-end">
          <p className="text-lg leading-relaxed text-black/75">[Quality statement placeholder — material and production details will be added once confirmed by 0PHASE. Nothing here is a product claim.]</p>
        </FadeUp>
      </div>
      <div className="relative mt-16 grid border-t border-black/20 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map((p, i) => (
          <div key={p.t} className="group border-b border-black/20 py-8 sm:pr-8 lg:border-b-0 lg:border-r last:border-r-0 lg:px-6 first:lg:pl-0">
            <p className="display text-7xl text-[var(--cobalt)] md:text-8xl"><Counter to={i + 1} /></p>
            <p className="mt-6 display-mid text-2xl">{p.t}</p>
            <p className="mt-3 text-sm leading-relaxed text-black/70">{p.p}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
