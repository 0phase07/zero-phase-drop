import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { MaskLines, FadeUp } from "@/motion/Reveal";
import { Marquee } from "@/motion/Marquee";

const SPECS = [["Drop", "01 — Zero State"], ["Pieces", "[TBA]"], ["Release", "[Date TBA]"], ["Edition", "[Limited — qty TBA]"]];

export function DropIntro() {
  return (
    <section data-testid="section-drop-intro" className="relative bg-[var(--off)] text-[var(--ink)]">
      <Marquee testId="editorial-marquee" duration={80} className="border-y border-black/10 bg-[var(--cobalt)] py-3 text-white" itemClassName="display-cond text-4xl md:text-6xl" items={["Zero is the start", "Nothing stays the same", "The next phase", "0PHASE — Drop 01"]} />
      <div className="wrap grid gap-12 py-24 md:grid-cols-12 md:py-36">
        <div className="md:col-span-7">
          <p className="label mb-8 text-black/55">/02 — Latest drop</p>
          <MaskLines lines={["THE", "NEXT", "PHASE."]} className="display text-[18vw] md:text-[11.5vw]" lineClassName={(i) => (i === 1 ? "outline-cobalt pl-[12vw]" : i === 2 ? "text-[var(--cobalt)]" : "")} />
        </div>
        <div className="flex flex-col justify-end md:col-span-4 md:col-start-9">
          <FadeUp>
            <p className="text-lg leading-relaxed text-black/75">[Drop introduction placeholder — two or three lines on what Drop 01 is and why it exists. Replace with 0PHASE copy.]</p>
            <dl className="mt-10 border-t border-black/15">
              {SPECS.map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-black/15 py-3"><dt className="label text-black/55">{k}</dt><dd className="font-mono text-sm">{v}</dd></div>
              ))}
            </dl>
            <Link to="/collections/zero-state" className="btn-solid mt-10" data-testid="drop-intro-cta">Enter the drop <ArrowUpRight size={16} /></Link>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
