import { MaskLines, FadeUp } from "@/motion/Reveal";
import { fitVw } from "@/lib/format";

// Reusable page header — typographic poster composition. Shopify: sections/page-hero.liquid
export function PageHero({ index = "00", label, lines, intro, dark = false, children, testId = "page-hero" }) {
  return (
    <section data-testid={testId} className={`relative overflow-hidden pt-28 md:pt-36 pb-10 md:pb-16 wrap ${dark ? "bg-[var(--ink)] text-white" : "bg-[var(--off)] text-[var(--ink)]"}`}>
      <div className={`absolute inset-0 pointer-events-none opacity-60 halftone-fade ${dark ? "halftone" : "halftone-ink"}`} style={{ WebkitMaskImage: "linear-gradient(180deg,#000,transparent 70%)", maskImage: "linear-gradient(180deg,#000,transparent 70%)" }} />
      <div className="relative flex items-start justify-between gap-6 label mb-8 md:mb-12">
        <span className={dark ? "text-white/70" : "text-black/60"}>/{index} — {label}</span>
        <span className="text-[var(--cobalt)]">0PHASE.SYS</span>
      </div>
      <div style={{ "--fs": `${fitVw(lines, 19)}vw`, "--fs-md": `${fitVw(lines, 12.5, 90)}vw` }}><MaskLines as="h1" animateNow lines={lines} className="relative display text-[length:var(--fs)] md:text-[length:var(--fs-md)]" lineClassName={(i) => (i % 2 === 1 ? (dark ? "outline-white" : "outline-ink") : "")} /></div>
      {(intro || children) && (
        <FadeUp delay={0.35} className="relative mt-8 md:mt-12 grid md:grid-cols-12 gap-6">
          {intro && <p className={`md:col-start-7 md:col-span-5 text-base md:text-lg leading-relaxed ${dark ? "text-white/75" : "text-black/70"}`}>{intro}</p>}
          {children && <div className="md:col-span-12">{children}</div>}
        </FadeUp>
      )}
    </section>
  );
}
