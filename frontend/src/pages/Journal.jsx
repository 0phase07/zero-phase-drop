import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { articles, articleBody, getArticle } from "@/data/journal";
import { PageHero } from "@/components/layout/PageHero";
import { NotFound } from "@/pages/Misc";
import { tone } from "@/graphics/Garment";
import { MaskLines, FadeUp } from "@/motion/Reveal";
import { usePageMeta } from "@/lib/usePageMeta";

function Cover({ a, className = "" }) {
  const t = tone(a.tone);
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: t.bg, color: t.stroke }}>
      <div className="absolute inset-0" style={{ backgroundImage: `radial-gradient(${t.dot} 1px, transparent 1.3px)`, backgroundSize: "7px 7px" }} />
      {a.image ? <img src={a.image} alt="" loading="lazy" className="absolute bottom-0 left-1/2 h-[92%] w-auto max-w-none -translate-x-1/2 object-contain transition-transform duration-[1200ms] group-hover:scale-105" /> : <p className="absolute inset-0 grid place-items-center display text-[18vw] md:text-[9vw] opacity-90">0</p>}
      <span className="absolute left-3 top-3 label !text-[10px]">[Journal image slot]</span>
    </div>
  );
}

export default function Journal() {
  usePageMeta("Journal", "0PHASE journal — stories, editorials and drop announcements.");
  const [lead, ...rest] = articles;
  return (
    <>
      <PageHero index="05" label="Journal" lines={["THE", "JOURNAL"]} intro="Brand stories, campaign notes and collection announcements. All article text is placeholder copy." />
      <section className="bg-[var(--off)] wrap pb-24" data-testid="journal-list">
        <Link to={`/journal/${lead.slug}`} className="group grid gap-6 border-t border-black/15 pt-8 md:grid-cols-12" data-testid={`journal-card-${lead.slug}`}>
          <Cover a={lead} className="aspect-[4/3] md:col-span-7" />
          <div className="flex flex-col justify-between md:col-span-5">
            <div><p className="label text-[var(--cobalt)]">{lead.tag} · {lead.date}</p><h2 className="mt-4 display text-5xl md:text-7xl group-hover:text-[var(--cobalt)] transition-colors">{lead.title}</h2><p className="mt-4 text-black/70">{lead.excerpt}</p></div>
            <span className="mt-6 inline-flex items-center gap-2 label-sm font-semibold">Read story <ArrowUpRight size={16} className="transition-transform group-hover:rotate-45" /></span>
          </div>
        </Link>
        <div className="mt-16 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((a, i) => (
            <FadeUp key={a.slug} delay={i * 0.06}>
              <Link to={`/journal/${a.slug}`} className="group block" data-testid={`journal-card-${a.slug}`}>
                <Cover a={a} className="aspect-[4/5]" />
                <p className="mt-4 label text-black/55">{a.tag} · {a.date}</p>
                <h3 className="mt-2 display-mid text-3xl group-hover:text-[var(--cobalt)] transition-colors">{a.title}</h3>
                <p className="mt-2 text-sm text-black/65">{a.excerpt}</p>
              </Link>
            </FadeUp>
          ))}
        </div>
      </section>
    </>
  );
}

export function Article() {
  const { slug } = useParams();
  const a = getArticle(slug);
  usePageMeta(a?.title || "Not found", a?.excerpt);
  if (!a) return <NotFound />;
  const i = articles.indexOf(a);
  const next = articles[(i + 1) % articles.length];
  return (
    <article data-testid="journal-article">
      <section className="bg-[var(--ink)] text-white wrap pt-28 pb-12 md:pt-36">
        <Link to="/journal" className="label link-u text-white/70">← Journal</Link>
        <p className="mt-8 label text-[var(--cobalt)]">{a.tag} · {a.date}</p>
        <MaskLines as="h1" animateNow lines={a.lines} className="mt-4 display text-[14vw] md:text-[9vw]" lineClassName={(k) => (k === 1 ? "outline-white" : "")} />
      </section>
      <motion.div initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}><Cover a={a} className="h-[60vh] md:h-[80vh]" /></motion.div>
      <section className="bg-[var(--paper)] wrap py-16 md:py-24">
        <div className="mx-auto max-w-2xl space-y-8 text-lg leading-relaxed text-black/80">
          <p className="text-xl md:text-2xl text-[var(--ink)]">{a.excerpt}</p>
          {articleBody.map((p, k) => (k === 2 ? <blockquote key={k} className="border-l-4 border-[var(--cobalt)] pl-6 display-mid text-3xl text-[var(--cobalt)]">{p}</blockquote> : <p key={k}>{p}</p>))}
        </div>
      </section>
      <Link to={`/journal/${next.slug}`} className="group block bg-[var(--cobalt)] wrap py-16 text-white" data-testid="journal-next-link">
        <p className="label text-white/80">Next story</p>
        <p className="mt-3 display text-5xl md:text-8xl transition-[letter-spacing] duration-500 group-hover:tracking-[-0.03em]">{next.title} →</p>
      </Link>
    </article>
  );
}
