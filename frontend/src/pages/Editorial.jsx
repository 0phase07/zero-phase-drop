import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { PageHero } from "@/components/layout/PageHero";
import { MaskLines, FadeUp } from "@/motion/Reveal";
import { usePageMeta } from "@/lib/usePageMeta";
import { fitVw } from "@/lib/format";

const STATEMENTS = [["ZERO", "IS THE", "START."], ["NOTHING", "STAYS", "THE SAME."], ["NO NOISE.", "ONLY", "INTENTION."], ["THE", "NEXT", "PHASE."]];

function Statement({ lines, i }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], i % 2 ? ["-6%", "6%"] : ["6%", "-6%"]);
  const track = useTransform(scrollYProgress, [0.2, 0.5], ["0.04em", "-0.055em"]);
  const dark = i % 2 === 0;
  return (
    <section ref={ref} className={`relative overflow-hidden py-24 md:py-36 wrap ${dark ? "bg-[var(--ink)] text-white" : i === 1 ? "bg-[var(--cobalt)] text-white" : "bg-[var(--off)] text-[var(--ink)]"}`} data-testid={`manifesto-statement-${i}`}>
      <p className="label mb-8 opacity-60">/ Statement 0{i + 1}</p>
      <motion.div style={{ x, letterSpacing: track, "--fs": `${fitVw(lines, 20)}vw`, "--fs-md": `${fitVw(lines, 13, 80)}vw` }}>
        <MaskLines lines={lines} className="display text-[length:var(--fs)] md:text-[length:var(--fs-md)]" lineClassName={(k) => (k === 1 ? (dark ? "outline-white" : i === 1 ? "outline-white" : "outline-ink") : "")} />
      </motion.div>
      <FadeUp className="mt-10 grid md:grid-cols-12"><p className="md:col-span-4 md:col-start-8 opacity-80">[Manifesto paragraph 0{i + 1} placeholder — replace with 0PHASE’s words.]</p></FadeUp>
    </section>
  );
}

export function ManifestoPage() {
  usePageMeta("Manifesto", "The 0PHASE manifesto.");
  return (
    <>
      <PageHero dark index="06" label="Brand manifesto" lines={["MANI", "FESTO"]} intro="Four statements. Typography only. [Final manifesto copy to be provided.]" />
      {STATEMENTS.map((l, i) => <Statement key={i} lines={l} i={i} />)}
    </>
  );
}

export function About() {
  usePageMeta("About", "About 0PHASE.");
  const facts = [["Category", "Premium contemporary streetwear"], ["Founded", "[Year placeholder]"], ["Based in", "[City placeholder]"], ["Founder(s)", "[Name placeholder]"]];
  return (
    <>
      <PageHero index="05" label="About 0PHASE" lines={["ABOUT", "0PHASE"]} intro="[Brand story placeholder — 0PHASE will provide its history and people. Nothing here is invented.]" />
      <section className="bg-[var(--ink)] text-white wrap grid gap-12 py-24 md:grid-cols-12" data-testid="about-content">
        <div className="md:col-span-6">
          <MaskLines lines={["EXPERIMENTAL.", "MINIMAL.", "ARCHITECTURAL."]} className="display-cond text-[12vw] md:text-[6.2vw]" lineClassName={(i) => (i === 1 ? "text-[var(--cobalt)]" : "")} />
        </div>
        <div className="md:col-span-5 md:col-start-8 space-y-8">
          <p className="text-lg leading-relaxed text-white/80">[About paragraph placeholder — what 0PHASE makes, who it’s for and why the name starts at zero.]</p>
          <dl className="border-t border-white/15">{facts.map(([k, v]) => <div key={k} className="flex justify-between border-b border-white/15 py-3"><dt className="label text-white/55">{k}</dt><dd className="text-right">{v}</dd></div>)}</dl>
          <div className="flex flex-wrap gap-3"><Link to="/manifesto" className="btn-cobalt" data-testid="about-manifesto-link">Read the manifesto</Link><Link to="/shop" className="btn-ghost text-white hover:!bg-white hover:!text-[var(--ink)]" data-testid="about-shop-link">Shop</Link></div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-[var(--cobalt)] py-20 wrap" aria-hidden="true">
        <img src="/brand/0phase-wordmark.png" alt="" className="w-full" />
      </section>
    </>
  );
}
