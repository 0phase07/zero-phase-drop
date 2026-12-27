import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { hasWebGL } from "@/scene/Scene3D";

const Scene3D = lazy(() => import("@/scene/Scene3D"));
const STEPS = [
  { k: "01", t: "FORM", p: "[Storytelling chapter 01 placeholder — how a 0PHASE piece takes shape.]" },
  { k: "02", t: "SIGNAL", p: "[Storytelling chapter 02 placeholder — colour, cobalt and the campaign language.]" },
  { k: "03", t: "RELEASE", p: "[Storytelling chapter 03 placeholder — the drop and what happens next.]" },
];

function Fallback({ progress }) {
  const rot = useTransform(progress, [0, 1], [-25, 25]);
  return (
    <div className="grid h-full place-items-center" style={{ perspective: 900 }} data-testid="scene-3d-fallback">
      <motion.img src="/brand/0phase-mark.png" alt="" className="w-[42vw] max-w-[360px] drop-shadow-[0_40px_60px_rgba(49,112,245,0.45)]" style={{ rotateY: rot }} />
    </div>
  );
}

export function Chamber() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const [gl, setGl] = useState(false);
  const [small, setSmall] = useState(false);
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const backX = useTransform(scrollYProgress, [0, 1], ["10%", "-45%"]);
  useMotionValueEvent(scrollYProgress, "change", (v) => setStep(Math.min(2, Math.floor(v * 3))));
  useEffect(() => { setGl(hasWebGL()); setSmall(window.innerWidth < 768); }, []);

  return (
    <section ref={ref} data-testid="section-chamber" className="relative h-[300vh] bg-[var(--ink)] text-white">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.p style={{ x: backX }} className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap display-cond text-[46vw] md:text-[34vw] text-white/[0.05] select-none" aria-hidden="true">PHASE CHAMBER</motion.p>
        <div className="absolute inset-0">
          {gl && !reduced ? <Suspense fallback={<Fallback progress={scrollYProgress} />}><Scene3D progress={scrollYProgress} small={small} /></Suspense> : <Fallback progress={scrollYProgress} />}
        </div>
        <div className="pointer-events-none relative z-10 flex h-full flex-col justify-between wrap pt-24 pb-8 md:pb-12">
          <div className="flex justify-between label text-white/60"><span>/05 — Campaign story</span><span className="text-[var(--cobalt)]">3D environment · move your cursor</span></div>
          <div className="grid items-end gap-6 md:grid-cols-12">
            <div className="md:col-span-6">
              <div className="flex gap-2 mb-4">{STEPS.map((s, i) => <span key={s.k} className={`h-[3px] w-10 transition-colors duration-500 ${i <= step ? "bg-[var(--cobalt)]" : "bg-white/20"}`} />)}</div>
              <div className="relative h-[19vw] md:h-[10vw] overflow-hidden">
                {STEPS.map((s, i) => (
                  <motion.h3 key={s.k} className="absolute inset-0 display text-[19vw] md:text-[10vw]" animate={{ y: i === step ? "0%" : i < step ? "-105%" : "105%" }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} data-testid={`chamber-step-${s.k}`}>{s.t}</motion.h3>
                ))}
              </div>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <p className="font-mono text-sm text-[var(--cobalt)]">{STEPS[step].k} / 03</p>
              <p className="mt-3 text-base leading-relaxed text-white/80">{STEPS[step].p}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
