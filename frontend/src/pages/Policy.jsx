import { PageHero } from "@/components/layout/PageHero";
import { FadeUp } from "@/motion/Reveal";
import { policies } from "@/data/site";
import { usePageMeta } from "@/lib/usePageMeta";

export function PolicySections({ sections }) {
  return (
    <div className="border-t border-black/15">
      {sections.map((s, i) => (
        <FadeUp key={s.h} delay={i * 0.04} className="grid gap-2 border-b border-black/15 py-6 md:grid-cols-12">
          <p className="font-mono text-xs text-[var(--cobalt)] md:col-span-1">{String(i + 1).padStart(2, "0")}</p>
          <h2 className="display-mid text-2xl md:col-span-4">{s.h}</h2>
          <p className="text-black/70 md:col-span-7">{s.p}</p>
        </FadeUp>
      ))}
    </div>
  );
}

export default function Policy({ kind, index }) {
  const pol = policies[kind];
  usePageMeta(pol.title, `${pol.title} — 0PHASE.`);
  return (
    <>
      <PageHero index={index} label={pol.title} lines={pol.lines} intro="Placeholder policy. Final wording will be supplied by 0PHASE and managed in Shopify → Settings → Policies." />
      <section className="bg-[var(--off)] wrap pb-24" data-testid={`policy-${kind}`}><PolicySections sections={pol.sections} /></section>
    </>
  );
}
