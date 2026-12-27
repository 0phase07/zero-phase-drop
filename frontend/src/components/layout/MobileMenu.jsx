import { useEffect } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { nav, social } from "@/data/site";
import { useShop } from "@/store/ShopContext";
import { getLenis } from "@/motion/SmoothScroll";

const EASE = [0.16, 1, 0.3, 1];

export function MobileMenu({ open, onClose }) {
  const { wishlist, setSearchOpen } = useShop();
  useEffect(() => {
    const l = getLenis();
    if (open) l?.stop(); else l?.start();
    return () => { getLenis()?.start(); };
  }, [open]);
  const links = [...nav, { label: "Wishlist", to: "/wishlist" }, { label: "Account", to: "/account" }, { label: "Support", to: "/contact" }];
  return (
    <AnimatePresence>
      {open && (
        <motion.div data-testid="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[60] flex flex-col bg-[var(--ink)] text-white" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.7, ease: EASE }}>
          <div className="wrap flex h-16 items-center justify-between border-b border-white/10">
            <span className="label text-white/60">Menu / 0PHASE</span>
            <button type="button" onClick={onClose} aria-label="Close menu" className="grid h-11 w-11 place-items-center active:scale-90" data-testid="mobile-menu-close-button"><X size={24} /></button>
          </div>
          <nav className="wrap flex-1 overflow-y-auto py-6" aria-label="Mobile">
            {links.map((n, i) => (
              <div key={n.to} className="overflow-hidden border-b border-white/10">
                <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.05 }}>
                  <Link to={n.to} onClick={onClose} className="flex items-baseline justify-between py-3 display text-[10vw] sm:text-7xl active:text-[var(--cobalt)]" data-testid={`mobile-nav-${n.label.toLowerCase().replace(/\s/g, "-")}-link`}>
                    {n.label}
                    <span className="label text-white/50">{n.label === "Wishlist" ? `(${wishlist.length})` : `0${i + 1}`}</span>
                  </Link>
                </motion.div>
              </div>
            ))}
          </nav>
          <div className="wrap flex items-center justify-between gap-4 border-t border-white/10 py-5 pb-[max(20px,env(safe-area-inset-bottom))]">
            <button type="button" className="btn-cobalt h-11" onClick={() => { onClose(); setSearchOpen(true); }} data-testid="mobile-menu-search-button">Search</button>
            <div className="flex gap-4 label text-white/70">
              {social.map((s) => <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="link-u">{s.label}</a>)}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
