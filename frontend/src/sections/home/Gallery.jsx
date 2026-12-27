import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { campaigns } from "@/data/campaigns";

const Panel = ({ children, className = "", style }) => <div className={`relative h-[70vh] md:h-[78vh] shrink-0 snap-center overflow-hidden ${className}`} style={style}>{children}</div>;

function Panels() {
  return (
    <>
      <Panel className="w-[78vw] md:w-[34vw] bg-[var(--off)] text-[var(--ink)] flex flex-col justify-between p-6 md:p-10">
        <p className="label text-black/55">/08 — Campaign gallery</p>
        <p className="display text-[18vw] md:text-[8vw]">LOOK<br /><span className="text-[var(--cobalt)]">BOOK</span><br /><span className="outline-ink">00—03</span></p>
        <p className="label text-black/55">Drag / scroll →</p>
      </Panel>
      {campaigns.map((c, i) => (
        <Panel key={c.id} className="w-[78vw] md:w-[40vw]" style={{ background: c.bg, color: c.fg }}>
          <p className="absolute left-5 top-5 label z-10">LOOK {c.id} — {c.name}</p>
          <p className="absolute inset-x-0 top-[12%] text-center display-cond text-[34vw] md:text-[16vw] leading-none text-transparent" style={{ WebkitTextStroke: `1px ${c.fg}` }} aria-hidden="true">{c.id}</p>
          <motion.img src={c.image} alt={c.imageAlt} loading="lazy" className="absolute bottom-0 left-1/2 h-[88%] w-auto max-w-none -translate-x-1/2 object-contain" initial={{ scale: 1.15, y: 40 }} whileInView={{ scale: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} />
          <p className="absolute bottom-5 right-5 label z-10">[Gallery image slot 0{i + 1}]</p>
        </Panel>
      ))}
      <Panel className="w-[78vw] md:w-[30vw] poster-grad text-white flex flex-col justify-between p-6 md:p-10">
        <div className="halftone absolute inset-0 opacity-50" style={{ WebkitMaskImage: "linear-gradient(180deg,#000,transparent 60%,#000)", maskImage: "linear-gradient(180deg,#000,transparent 60%,#000)" }} />
        <p className="relative display text-[14vw] md:text-[5.5vw]">NO<br />NOISE.<br />ONLY<br />INTENT.</p>
        <p className="relative display-mid text-xl text-[var(--cobalt-ink)]">[Poster statement placeholder]</p>
      </Panel>
    </>
  );
}

export function Gallery() {
  const ref = useRef(null);
  const track = useRef(null);
  const [desk, setDesk] = useState(false);
  const [dist, setDist] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  useEffect(() => {
    const m = () => { setDesk(window.innerWidth >= 768); if (track.current) setDist(track.current.scrollWidth - window.innerWidth); };
    m();
    window.addEventListener("resize", m);
    return () => window.removeEventListener("resize", m);
  }, [desk]);

  if (!desk) {
    return (
      <section ref={ref} data-testid="section-gallery" className="relative bg-[var(--ink)] py-16">
        <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-4" data-lenis-prevent>
          <Panels />
        </div>
      </section>
    );
  }
  return (
    <section ref={ref} data-testid="section-gallery" className="relative h-[320vh] bg-[var(--ink)]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className="flex gap-4 pl-[var(--pad)] pr-[var(--pad)]"><Panels /></motion.div>
      </div>
    </section>
  );
}
