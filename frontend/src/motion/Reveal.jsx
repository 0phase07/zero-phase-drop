import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];
const VIEW = { once: true, amount: 0.15 };

// Masked line-by-line reveal. Observer sits on the unclipped wrapper; lines are clipped inside.
export function MaskLines({ lines, className = "", lineClassName = "", delay = 0, stagger = 0.09, as = "h2", animateNow = false, testId }) {
  const Tag = motion[as];
  const trigger = animateNow ? { animate: "show" } : { whileInView: "show", viewport: VIEW };
  return (
    <Tag className={className} initial="hide" {...trigger} data-testid={testId}>
      {lines.map((l, i) => (
        <span key={`${l}-${i}`} className="block overflow-hidden pb-[0.04em]">
          <motion.span
            className={`block will-change-transform ${typeof lineClassName === "function" ? lineClassName(i) : lineClassName}`}
            variants={{ hide: { y: "108%" }, show: { y: "0%", transition: { duration: 1.05, ease: EASE, delay: delay + i * stagger } } }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

// Letter-by-letter reveal for short words.
export function Letters({ text, className = "", delay = 0, animateNow = false }) {
  const trigger = animateNow ? { animate: "show" } : { whileInView: "show", viewport: VIEW };
  return (
    <motion.span className={`inline-flex ${className}`} initial="hide" {...trigger} aria-label={text}>
      {text.split("").map((ch, i) => (
        <span key={i} className="inline-block overflow-hidden" aria-hidden="true">
          <motion.span className="inline-block" variants={{ hide: { y: "110%" }, show: { y: 0, transition: { duration: 0.8, ease: EASE, delay: delay + i * 0.035 } } }}>
            {ch === " " ? "\u00A0" : ch}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

export function FadeUp({ children, className = "", delay = 0, y = 28 }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={VIEW} transition={{ duration: 0.9, ease: EASE, delay }}>
      {children}
    </motion.div>
  );
}
