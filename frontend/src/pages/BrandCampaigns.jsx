import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { campaigns } from "@/data/campaigns";
import { products } from "@/data/products";
import { PageHero } from "@/components/layout/PageHero";
import { ProductCard } from "@/components/product/ProductCard";
import { MaskLines, FadeUp } from "@/motion/Reveal";
import { Orbit } from "@/graphics/Orbit";
import { Manifesto } from "@/sections/home/Manifesto";
import { Philosophy } from "@/sections/home/Philosophy";
import { Chamber } from "@/sections/home/Chamber";
import { Quality } from "@/sections/home/Quality";
import { Community } from "@/sections/home/Community";
import { Gallery } from "@/sections/home/Gallery";
import { PosterBanner } from "@/sections/home/PosterBanner";
import { usePageMeta } from "@/lib/usePageMeta";

// PAGE — THE BRAND. Shopify: templates/page.brand.json
export function Brand() {
  usePageMeta("The Brand", "The 0PHASE manifesto, philosophy and creative direction.");
  return (
    <>
      <PageHero dark index="02" label="The Brand" lines={["THE", "BRAND"]} intro="[Brand story placeholder — who 0PHASE is, in the brand’s own words. Nothing here is invented.]">
        <div className="flex flex-wrap gap-3"><Link to="/manifesto" className="btn-cobalt" data-testid="brand-manifesto-link">Read the manifesto</Link><Link to="/drop" className="btn-ghost text-white hover:!bg-white hover:!text-[var(--ink)]" data-testid="brand-shop-link">Shop the drop</Link></div>
      </PageHero>
      <Manifesto />
      <Philosophy />
      <Chamber />
      <Quality />
      <Community />
    </>
  );
}

function Lookbook({ c, i }) {
  const handle = c.cta.to.split("/").pop();
  const look = products.filter((p) => p.collections.includes(handle)).slice(0, 3);
  const flip = i % 2 === 1;
  return (
    <section className="grid border-b border-black/10 bg-[var(--off)] lg:grid-cols-2" data-testid={`lookbook-${c.id}`}>
      <div className={`relative min-h-[80vh] overflow-hidden lg:sticky lg:top-[72px] lg:h-[calc(100vh-72px)] ${flip ? "lg:order-2" : ""}`} style={{ background: c.bg, color: c.fg }}>
        <p className="absolute inset-x-0 top-[8%] text-center display-cond text-[46vw] lg:text-[24vw] leading-none text-transparent" style={{ WebkitTextStroke: `1.5px ${c.fg}` }} aria-hidden="true">{c.id}</p>
        <Orbit className="pointer-events-none absolute left-[-10%] top-[55%] w-[120%]" color={c.fg} dot={c.accent} rotate={-8} dur={16} />
        <motion.img src={c.image} alt={c.imageAlt} loading="lazy" className="absolute bottom-0 left-1/2 h-[90%] w-auto max-w-none -translate-x-1/2 object-contain" initial={{ opacity: 0, y: 60, scale: 1.05 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }} />
        <p className="absolute left-5 top-5 label">Look {c.id} — {c.code}</p>
      </div>
      <div className="wrap flex flex-col justify-center gap-10 py-16 lg:py-24">
        <div>
          <p className="label text-black/55">/ Campaign {c.id}</p>
          <MaskLines lines={c.lines} className="mt-4 display text-[15vw] lg:text-[7vw]" lineClassName={(k) => (k === 1 ? "outline-ink" : "")} />
          <FadeUp><p className="mt-6 display-mid text-2xl text-[var(--cobalt)]">{c.statement}</p><p className="mt-3 max-w-md text-black/70">{c.description}</p></FadeUp>
        </div>
        <div>
          <p className="label mb-4">Shop the look</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{look.map((p, k) => <ProductCard key={p.handle} product={p} index={k} />)}</div>
          <Link to={c.cta.to} className="btn-solid mt-8" data-testid={`lookbook-cta-${c.id}`}>{c.cta.label} <ArrowRight size={15} /></Link>
        </div>
      </div>
    </section>
  );
}

// PAGE — CAMPAIGNS. Shopify: templates/page.campaigns.json (campaign blocks)
export function Campaigns() {
  usePageMeta("Campaigns", "0PHASE campaigns and lookbooks.");
  return (
    <>
      <PageHero dark index="04" label="Campaigns" lines={["CAMP", "AIGNS"]} intro="Three looks, one language. Scroll each lookbook and shop the pieces worn.">
        <nav className="flex flex-wrap gap-2" aria-label="Campaign index">{campaigns.map((c) => <a key={c.id} href={`#look-${c.id}`} className="h-10 border border-white/25 px-4 label leading-10 hover:bg-[var(--cobalt)] hover:border-[var(--cobalt)]" data-testid={`campaign-index-${c.id}`}>{c.id} — {c.name}</a>)}</nav>
      </PageHero>
      {campaigns.map((c, i) => <div key={c.id} id={`look-${c.id}`} className="scroll-mt-16"><Lookbook c={c} i={i} /></div>)}
      <Gallery />
      <PosterBanner />
    </>
  );
}
