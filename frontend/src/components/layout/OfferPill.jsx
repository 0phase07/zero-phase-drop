import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useLocation } from "react-router-dom";
import { NewsletterForm } from "@/sections/home/Newsletter";

// First-order offer — appears once after 9s, never on checkout-like pages; dismissal remembered.
export function OfferPill() {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [gone, setGone] = useState(() => localStorage.getItem("0p_offer") === "x");
  const { pathname } = useLocation();
  useEffect(() => { const t = setTimeout(() => setReady(true), 9000); return () => clearTimeout(t); }, []);
  const dismiss = () => { localStorage.setItem("0p_offer", "x"); setGone(true); };
  if (gone || !ready || pathname === "/cart") return null;
  return (
    <div className="fixed bottom-4 left-4 z-40 max-w-[calc(100vw-2rem)]">
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div key="panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="w-[340px] max-w-full bg-[var(--cobalt)] p-5 text-white shadow-2xl" data-testid="offer-panel">
            <div className="flex items-start justify-between"><p className="display text-4xl">[X]% OFF<br />FIRST ORDER</p><button type="button" aria-label="Close offer" onClick={dismiss} className="grid h-9 w-9 place-items-center" data-testid="offer-close-button"><X size={18} /></button></div>
            <p className="my-3 text-sm text-white/85">Join the list for drop access. Offer value is a placeholder.</p>
            <NewsletterForm source="offer" compact />
          </motion.div>
        ) : (
          <motion.div key="pill" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="flex items-center bg-[var(--ink)] text-white shadow-xl">
            <button type="button" onClick={() => setOpen(true)} className="h-11 px-4 label-sm font-semibold hover:text-[var(--cobalt)]" data-testid="offer-pill-button">Get [X]% off</button>
            <button type="button" onClick={dismiss} aria-label="Dismiss offer" className="grid h-11 w-10 place-items-center border-l border-white/15" data-testid="offer-pill-dismiss"><X size={14} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
