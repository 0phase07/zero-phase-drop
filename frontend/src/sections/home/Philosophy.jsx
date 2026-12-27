import { motion } from "framer-motion";
import { MaskLines, FadeUp } from "@/motion/Reveal";

const PILLARS = ["Experimental", "Minimal", "Architectural", "Confident"];
const draw = (d) => ({ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 1.8, delay: d, ease: [0.16, 1, 0.3, 1] } } });

function Blueprint() {
  return (
    <motion.svg viewBox="0 0 400 420" className="w-full max-w-[520px]" fill="none" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} aria-label="Technical drawing of a hoodie silhouette">
      <defs><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" stroke="rgba(255,255,255,.07)" /></pattern></defs>
      <rect width="400" height="420" fill="url(#grid)" />
      <motion.path variants={draw(0)} d="M124 100 L164 76 Q200 104 236 76 L276 100 L332 240 L344 356 L308 360 L292 224 L290 392 L110 392 L108 224 L92 360 L56 356 L68 240 Z" stroke="#fff" strokeWidth="1.4" />
      <motion.path variants={draw(0.3)} d="M164 76 Q152 20 200 16 Q248 20 236 76 Q200 104 164 76 Z" stroke="#fff" strokeWidth="1.4" />
      <motion.path variants={draw(0.6)} d="M144 284 H256 L268 340 H132 Z M188 100 L184 164 M212 100 L216 164" stroke="#fff" strokeWidth="1" />
      <motion.path variants={draw(0.9)} d="M108 410 H290 M108 404 v12 M290 404 v12 M360 100 V392 M354 100 h12 M354 392 h12" stroke="#3170F5" strokeWidth="1.2" />
      <g fill="#3170F5" fontFamily="JetBrains Mono" fontSize="10"><text x="176" y="406">A — [TBA]</text><text x="366" y="250" transform="rotate(90 366 250)">B — [TBA]</text><text x="10" y="20">FIG.01 / SILHOUETTE STUDY</text></g>
    </motion.svg>
  );
}

export function Philosophy() {
  return (
    <section data-testid="section-philosophy" className="grid bg-[var(--ink-2)] text-white md:grid-cols-2">
      <div className="relative flex items-center justify-center border-b border-white/10 p-8 md:border-b-0 md:border-r md:p-16"><Blueprint /></div>
      <div className="flex flex-col justify-between gap-12 wrap py-20 md:py-28">
        <p className="label text-white/60">/07 — Philosophy</p>
        <MaskLines lines={["ZERO", "IS THE", "START."]} className="display text-[18vw] md:text-[9vw]" lineClassName={(i) => (i === 1 ? "outline-white" : i === 2 ? "text-[var(--cobalt)]" : "")} />
        <FadeUp>
          <p className="max-w-md text-lg leading-relaxed text-white/75">[Brand philosophy placeholder — replace with 0PHASE’s point of view on design, culture and craft.]</p>
          <ul className="mt-10 grid grid-cols-2 border-t border-white/15">
            {PILLARS.map((p, i) => <li key={p} className="flex items-baseline gap-3 border-b border-white/15 py-4 pr-2"><span className="font-mono text-xs text-[var(--cobalt)]">0{i + 1}</span><span className="display-mid text-xl md:text-2xl">{p}</span></li>)}
          </ul>
        </FadeUp>
      </div>
    </section>
  );
}
