import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { campaigns } from "@/data/campaigns";
import { useShop } from "@/store/ShopContext";
import { MaskLines } from "@/motion/Reveal";
import { Magnetic } from "@/motion/Magnetic";
import { Orbit, Crosshair } from "@/graphics/Orbit";

const EASE = [0.16, 1, 0.3, 1];

function Selector({ active, onSelect }) {
  return (
    <div className="flex items-center gap-2.5 md:gap-3" role="tablist" aria-label="Campaign looks">
      {campaigns.map((c, i) => {
        const on = i === active;
        return (
          <button key={c.id} type="button" role="tab" aria-selected={on} aria-label={`Look ${c.id}: ${c.name}`} onClick={() => onSelect(i)} className={`relative shrink-0 overflow-hidden rounded-full transition-[width,height,transform] duration-500 [transition-timing-function:var(--ease-out)] hover:scale-105 active:scale-95 ${on ? "h-14 w-14 md:h-[84px] md:w-[84px]" : "h-11 w-11 md:h-16 md:w-16"}`} style={{ background: c.bg, boxShadow: on ? "0 0 0 2px #fff, 0 0 0 4px #08080A" : "0 0 0 1px rgba(255,255,255,.4)" }} data-testid={`campaign-selector-${c.id}`}>
            <img src={c.image} alt="" className="absolute left-1/2 top-[6%] h-[260%] w-auto max-w-none -translate-x-1/2 object-cover" />
            {on && <motion.span layoutId="sel-ring" className="absolute inset-0 rounded-full ring-2 ring-[var(--cobalt)]" />}
          </button>
        );
      })}
    </div>
  );
}

export function Hero() {
  const [i, setI] = useState(0);
  const c = campaigns[i];
  const { setHeroTone } = useShop();
  const ref = useRef(null);
  const light = c.fg === "#08080A";
  useEffect(() => { setHeroTone(light ? "light" : "dark"); }, [light, setHeroTone]);
  useEffect(() => () => setHeroTone("dark"), [setHeroTone]);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bigScale = useTransform(scrollYProgress, [0, 1], [1, 1.45]);
  const bigY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const modelY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const headX = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const backX = useTransform(mx, (v) => v * -40);
  const backYp = useTransform(my, (v) => v * -24);
  const modelX = useTransform(mx, (v) => v * 22);
  const rotY = useTransform(mx, (v) => v * 7);
  const rotX = useTransform(my, (v) => v * -5);
  const floatX = useTransform(mx, (v) => v * 90);
  const floatY = useTransform(my, (v) => v * 60);
  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    mx.set(e.clientX / window.innerWidth - 0.5);
    my.set(e.clientY / window.innerHeight - 0.5);
  };
  const fg = c.fg;
  const sub = light ? "text-black/70" : "text-white/80";

  return (
    <section ref={ref} onPointerMove={onMove} data-testid="hero-campaign" className="relative h-[100svh] min-h-[640px] overflow-hidden" style={{ color: fg }} aria-label="Campaign">
      <motion.div className="absolute inset-0" animate={{ backgroundColor: c.bg }} transition={{ duration: 0.9, ease: EASE }} />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(60% 55% at 50% 45%, rgba(255,255,255,.18), transparent 70%)" }} />
      <div className={`absolute inset-x-0 bottom-0 h-1/2 pointer-events-none opacity-40 ${light ? "halftone-ink" : "halftone"}`} style={{ WebkitMaskImage: "linear-gradient(0deg,#000,transparent)", maskImage: "linear-gradient(0deg,#000,transparent)" }} />
      <div className="grain absolute inset-0 pointer-events-none" />

      {/* Layer 1 — outlined wordmark behind the subject */}
      <motion.div className="absolute inset-x-0 top-[17%] md:top-[12%] flex justify-center pointer-events-none" style={{ x: backX, y: backYp, opacity: fade }}>
        <motion.p style={{ scale: bigScale, y: bigY, WebkitTextStroke: `1.5px ${fg}` }} className="display-cond select-none text-[33vw] md:text-[27vw] leading-none text-transparent" aria-hidden="true" data-testid="hero-outline-wordmark">0PHASE</motion.p>
      </motion.div>

      {/* Layer 2 — orbit + floating geometry */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ x: floatX, y: floatY, opacity: fade }}>
        <Orbit className="absolute left-[-10%] top-[48%] w-[120%] md:left-[8%] md:w-[84%]" color={fg} dot={c.accent} rotate={-8} />
        <Crosshair className="absolute left-[12%] top-[30%] h-8 w-8 hidden md:block" color={fg} />
        <span className="absolute right-[18%] top-[26%] h-3 w-3 border" style={{ borderColor: fg }} />
        <span className="absolute right-[30%] bottom-[30%] h-2 w-2 rounded-full" style={{ background: c.accent }} />
        <span className="absolute left-[30%] top-[22%] h-px w-24 hidden md:block" style={{ background: fg }} />
      </motion.div>

      {/* Layer 3 — the subject */}
      <motion.div className="absolute inset-x-0 bottom-0 top-[14%] md:top-[9%] flex justify-center" style={{ y: modelY, x: modelX, rotateY: rotY, rotateX: rotX, transformPerspective: 1200 }}>
        <AnimatePresence initial={false}>
          <motion.img key={c.id} src={c.image} alt={c.imageAlt} className="absolute bottom-0 h-full w-auto max-w-none object-contain drop-shadow-[0_40px_40px_rgba(0,0,0,0.35)]" initial={{ opacity: 0, x: 120, scale: 1.04, filter: "blur(10px)" }} animate={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, x: -120, filter: "blur(10px)" }} transition={{ duration: 0.9, ease: EASE }} data-testid="hero-campaign-image" fetchPriority="high" />
        </AnimatePresence>
      </motion.div>

      {/* Layer 4 — campaign copy */}
      <div className="relative flex h-full flex-col justify-between wrap pt-20 md:pt-28 pb-5 md:pb-8">
        <div className="flex items-start justify-between gap-6">
          <div className="max-w-[300px] md:max-w-[360px]">
            <AnimatePresence initial={false}>
              <motion.p key={c.id} className="text-lg md:text-2xl font-medium leading-snug" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE, delay: 0.2 }} data-testid="hero-statement">{c.statement}</motion.p>
            </AnimatePresence>
          </div>
          <div className="text-right">
            <p className="display text-6xl md:text-[9rem]" data-testid="hero-campaign-number"><span style={{ WebkitTextStroke: `1.5px ${fg}`, color: "transparent" }}>{c.id}</span></p>
            <p className="label mt-1 whitespace-nowrap hidden sm:block">/ 0{campaigns.length} · {c.code}</p>
          </div>
        </div>

        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <motion.div style={{ x: headX }} className={`min-w-0 ${light ? "mix-blend-difference text-white" : ""}`}>
            <p className="label mb-3 flex items-center gap-2"><span className="h-px w-8" style={{ background: light ? "#fff" : fg }} /> // {c.code} — {c.name}</p>
            <MaskLines key={c.id} as="h1" animateNow delay={0.25} lines={c.lines} className="display text-[15vw] md:text-[10.5vw]" lineClassName={(k) => (k === 1 ? "pl-[6vw]" : "")} testId="hero-headline" />
            <AnimatePresence initial={false}><motion.p key={c.id} className={`mt-3 hidden max-w-md text-sm md:block ${sub}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>{c.description}</motion.p></AnimatePresence>
          </motion.div>
          <div className="flex items-end justify-between gap-4 md:flex-col md:items-end md:gap-5">
            <Selector active={i} onSelect={setI} />
            <Magnetic>
              <Link to={c.cta.to} className={`group inline-flex h-12 md:h-14 items-center gap-3 whitespace-nowrap px-4 md:px-7 label-sm font-semibold transition-[background-color,color,transform] duration-300 active:scale-95 ${light ? "bg-[var(--ink)] text-white hover:bg-[var(--cobalt)]" : "bg-white text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white"}`} data-testid="hero-shop-cta">
                {c.cta.label} <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Magnetic>
          </div>
        </div>
      </div>

      <div className="absolute right-[var(--pad)] top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-2 md:flex" aria-hidden="true">
        <span className="label !text-[10px]">Scroll</span>
        <span className="h-10 w-px overflow-hidden" style={{ background: `${fg}33` }}><span className="block h-4 w-px bob" style={{ background: fg }} /></span>
      </div>
    </section>
  );
}
