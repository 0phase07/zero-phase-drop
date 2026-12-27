import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/sections/home/Hero";
import { DropIntro } from "@/sections/home/DropIntro";
import { Manifesto } from "@/sections/home/Manifesto";
import { Featured } from "@/sections/home/Featured";
import { Gallery } from "@/sections/home/Gallery";
import { Newsletter } from "@/sections/home/Newsletter";
import { usePageMeta } from "@/lib/usePageMeta";

const Cta = ({ to, label, sub, testId, dark }) => (
  <Link to={to} className={`group flex items-center justify-between wrap py-8 transition-colors duration-300 ${dark ? "bg-[var(--ink)] text-white hover:bg-[var(--cobalt)]" : "bg-[var(--off)] hover:bg-[var(--ink)] hover:text-white"} border-t border-current/10`} data-testid={testId}>
    <span><span className="label opacity-60">{sub}</span><span className="block display text-4xl md:text-6xl">{label}</span></span>
    <ArrowRight size={36} className="transition-transform duration-300 group-hover:translate-x-2" />
  </Link>
);

// Homepage — campaign-led, five movements. Maps 1:1 to templates/index.json in Shopify.
export default function Home() {
  usePageMeta(null, "0PHASE — premium contemporary streetwear. The next phase starts at zero.");
  return (
    <>
      <Hero />
      <Manifesto />
      <Cta to="/brand" label="The Brand" sub="Manifesto · philosophy · direction" testId="home-brand-cta" dark />
      <DropIntro />
      <Featured />
      <Gallery />
      <Cta to="/campaigns" label="All campaigns" sub="Lookbooks · shop the look" testId="home-campaigns-cta" dark />
      <Newsletter />
    </>
  );
}
