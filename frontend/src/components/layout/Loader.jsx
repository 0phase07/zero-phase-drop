import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { pad2 } from "@/lib/format";

const EASE = [0.16, 1, 0.3, 1];

// Wordmark entrance: the 0 appears, PHASE unmasks beside it, counter runs, panel lifts.
export function Loader() {
  const [show, setShow] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    return !sessionStorage.getItem("0p_loaded");
  });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!show) return undefined;
    const start = performance.now();
    let id = 0;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / 1700);
      setN(Math.round(p * 100));
      if (p < 1) id = requestAnimationFrame(tick);
      else { sessionStorage.setItem("0p_loaded", "1"); setTimeout(() => setShow(false), 380); }
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div data-testid="site-loader" className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--cobalt)] text-white" exit={{ y: "-100%" }} transition={{ duration: 0.9, ease: EASE }}>
          <motion.div initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 150, damping: 14, delay: 0.1 }}>
            <motion.img
              src="/brand/0phase-wordmark.png"
              alt="0PHASE"
              className="w-[72vw] max-w-[640px] h-auto"
              initial={{ clipPath: "inset(0 72% 0 0)", x: "36%" }}
              animate={{ clipPath: "inset(0 0% 0 0)", x: "0%" }}
              transition={{ duration: 0.95, ease: EASE, delay: 0.85 }}
            />
          </motion.div>
          <div className="absolute bottom-6 left-0 right-0 wrap flex items-end justify-between label">
            <span>Loading the next phase</span>
            <span className="display text-6xl md:text-8xl tracking-tight" data-testid="loader-counter">{pad2(n)}{n === 100 ? "" : ""}</span>
          </div>
          <motion.div className="absolute bottom-0 left-0 h-[3px] bg-white" style={{ width: `${n}%` }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
