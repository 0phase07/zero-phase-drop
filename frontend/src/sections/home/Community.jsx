import { social } from "@/data/site";
import { MaskLines, FadeUp } from "@/motion/Reveal";

const TILES = ["cobalt", "ink", "silver", "ink", "cobalt", "paper"];
const BG = { cobalt: "#3170F5", ink: "#111115", silver: "#C9CCD3", paper: "#F2F1EC" };

export function Community() {
  return (
    <section data-testid="section-community" className="bg-[var(--off)] text-[var(--ink)] wrap py-24 md:py-36">
      <div className="grid gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <p className="label mb-6 text-black/55">/11 — Community</p>
          <MaskLines lines={["#0PHASE", "IN THE WILD"]} className="display text-[10.5vw] md:text-[8.5vw]" lineClassName={(i) => (i === 1 ? "outline-ink" : "")} />
        </div>
        <FadeUp className="md:col-span-4">
          <p className="text-black/70">Tag your fits. [Community copy placeholder — how 0PHASE features its people.]</p>
          <div className="mt-6 flex flex-wrap gap-3">{social.map((s) => <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="btn-ghost h-11" data-testid={`social-link-${s.label.toLowerCase()}`}>{s.label} {s.handle}</a>)}</div>
        </FadeUp>
      </div>
      <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-6">
        {TILES.map((t, i) => (
          <FadeUp key={i} delay={i * 0.05} className={i % 2 ? "md:mt-16" : ""}>
            <div className="relative aspect-[3/4] overflow-hidden" style={{ background: BG[t] }}>
              <div className={`${t === "silver" || t === "paper" ? "halftone-ink" : "halftone"} absolute inset-0 opacity-40`} style={{ WebkitMaskImage: "radial-gradient(circle at 30% 80%,#000,transparent 70%)", maskImage: "radial-gradient(circle at 30% 80%,#000,transparent 70%)" }} />
              <span className={`absolute left-3 top-3 label !text-[10px] ${t === "silver" || t === "paper" ? "text-black/60" : "text-white/75"}`}>Social image slot 0{i + 1}</span>
            </div>
          </FadeUp>
        ))}
      </div>
      <div className="mt-20 grid gap-6 border-t border-black/15 pt-10 md:grid-cols-12" data-testid="reviews-empty-state">
        <p className="label text-black/55 md:col-span-3">Customer reviews</p>
        <p className="md:col-span-6 text-black/75">No reviews yet. Verified reviews will appear here once a review app (e.g. Shopify Product Reviews) is connected — none are shown until they are real.</p>
      </div>
    </section>
  );
}
