import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { MaskLines } from "@/motion/Reveal";

// Composition 01 + 02 — halftone poster with garment campaign frame. Shopify: sections/poster-banner.liquid
export function PosterBanner() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const clip = useTransform(scrollYProgress, [0.1, 0.4], ["inset(18% 18% 18% 18%)", "inset(0% 0% 0% 0%)"]);
  return (
    <section ref={ref} data-testid="section-poster-banner" className="relative overflow-hidden poster-grad text-white">
      <div className="halftone absolute inset-0 opacity-60" style={{ WebkitMaskImage: "linear-gradient(180deg,#000 0%,transparent 45%,#000 100%)", maskImage: "linear-gradient(180deg,#000 0%,transparent 45%,#000 100%)" }} />
      <div className="relative wrap grid min-h-[100svh] grid-rows-[auto_1fr_auto] py-20 md:py-24">
        <div className="relative z-20 flex justify-between label"><span>/10 — Featured collection</span><span>[Collection code]</span></div>
        <div className="relative grid place-items-center py-10">
          <motion.div style={{ clipPath: clip }} className="relative aspect-[4/5] w-[78vw] max-w-[520px] overflow-hidden bg-[#9aa1b5]">
            <div className="absolute inset-0 halftone-ink opacity-30" />
            <motion.img style={{ y: imgY }} src="/media/campaign-model-01.webp" alt="Featured collection campaign placeholder" loading="lazy" className="absolute inset-x-0 bottom-0 mx-auto h-[96%] w-auto object-contain" />
            <span className="absolute bottom-3 left-3 label !text-[10px] text-black/70">[Collection image slot]</span>
          </motion.div>
          <MaskLines lines={["THE ZERO", "STATE", "COLLECTION"]} className="absolute left-0 top-4 z-10 display text-[11vw] md:text-[9vw] drop-shadow-[0_6px_30px_rgba(10,29,87,.35)]" />
        </div>
        <div className="relative z-10 grid gap-8 md:grid-cols-12 md:items-end">
          <p className="display-mid text-2xl md:text-4xl text-[var(--cobalt-ink)] md:col-span-6">NO NOISE.<br />ONLY INTENTION.</p>
          <div className="md:col-span-5 md:col-start-8 md:text-right">
            <p className="display text-5xl md:text-7xl text-[var(--cobalt)]">LIMITED ONLY</p>
            <Link to="/collections/zero-state" className="mt-4 inline-flex h-14 items-center bg-[var(--ink)] px-8 display-mid text-2xl text-white transition-[background-color,transform] duration-300 hover:bg-[var(--cobalt)] active:scale-95" data-testid="poster-shop-now-link">SHOP NOW</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
