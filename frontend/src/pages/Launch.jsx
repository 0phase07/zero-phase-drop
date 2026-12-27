import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { LAUNCH_AT, LAUNCH_LABEL, INSTAGRAM_URL } from "@/config/launch";
import { NewsletterForm } from "@/sections/home/Newsletter";
import { MaskLines } from "@/motion/Reveal";
import { Orbit } from "@/graphics/Orbit";
import { Wordmark, Mark } from "@/graphics/Logo";
import { usePageMeta } from "@/lib/usePageMeta";

const left = () => Math.max(0, LAUNCH_AT.getTime() - Date.now());
const parts = (ms) => [Math.floor(ms / 864e5), Math.floor(ms / 36e5) % 24, Math.floor(ms / 6e4) % 60, Math.floor(ms / 1e3) % 60];

export function useCountdown() {
  const [ms, setMs] = useState(left);
  useEffect(() => { const id = setInterval(() => setMs(left()), 250); return () => clearInterval(id); }, []);
  return ms;
}

// Standalone coming-soon page (no store header/footer). Shopify: templates/password.liquid + sections/launch-countdown.liquid
export default function Launch() {
  usePageMeta("A new phase is coming", "0PHASE — the first drop. 7 January 2027, 7:00 PM IST.");
  const ms = useCountdown();
  const live = ms === 0;
  return (
    <main className="relative min-h-[100svh] overflow-hidden bg-[var(--cobalt)] text-white" data-testid="launch-page">
      <div className="halftone absolute inset-0 opacity-35" style={{ WebkitMaskImage: "linear-gradient(180deg,#000,transparent 45%,#000)", maskImage: "linear-gradient(180deg,#000,transparent 45%,#000)" }} />
      <div className="grain absolute inset-0" />
      <Orbit className="pointer-events-none absolute left-[-20%] top-[30%] w-[140%] opacity-70 md:left-[5%] md:w-[90%]" color="#fff" dot="#08080A" rotate={-10} dur={18} />
      <motion.div className="pointer-events-none absolute -right-[8vw] top-[8vh] w-[38vw] max-w-[420px] opacity-20 spin-slow" aria-hidden="true"><Mark className="w-full h-auto" /></motion.div>
      <div className="relative z-10 flex min-h-[100svh] flex-col justify-between wrap py-6 md:py-8">
        <div className="flex items-center justify-between">
          <Wordmark className="h-7 md:h-9" />
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2 label link-u" data-testid="launch-instagram-link"><Instagram size={16} /> Instagram</a>
        </div>
        <div className="py-10">
          <p className="label mb-6 text-white/85" data-testid="launch-date-label">{LAUNCH_LABEL}</p>
          <MaskLines as="h1" animateNow lines={live ? ["THE DROP", "IS LIVE."] : ["A NEW PHASE", "IS COMING."]} className="display text-[13vw] md:text-[9vw]" lineClassName={(i) => (i === 1 ? "outline-white" : "")} testId="launch-headline" />
          <div className="mt-6 display-mid text-xl md:text-3xl text-[var(--ink)]"><p>THE FIRST DROP.</p><p>THE NEXT CHAPTER.</p></div>
        </div>
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            {live ? (
              <Link to="/drop" className="inline-flex h-16 items-center bg-[var(--ink)] px-10 display-mid text-2xl hover:bg-white hover:text-[var(--ink)]" data-testid="launch-shop-link">SHOP THE DROP</Link>
            ) : (
              <div className="grid grid-cols-4 gap-2 md:gap-4" role="timer" aria-live="off" data-testid="launch-countdown">
                {parts(ms).map((n, i) => (
                  <div key={i} className="border-t-2 border-white pt-2">
                    <p className="display text-[13vw] md:text-[7vw] tabular-nums leading-none" data-testid={`countdown-${["days", "hours", "minutes", "seconds"][i]}`}>{String(n).padStart(2, "0")}</p>
                    <p className="label mt-2 text-white/80">{["Days", "Hours", "Minutes", "Seconds"][i]}</p>
                  </div>
                ))}
              </div>
            )}
            <p className="mt-6 max-w-md display-mid text-lg text-[var(--ink)]">ZERO IS WHERE THE NEXT PHASE BEGINS.</p>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <p className="label mb-4 text-white/85">Get first access</p>
            <NewsletterForm source="launch" compact />
          </div>
        </div>
      </div>
    </main>
  );
}
