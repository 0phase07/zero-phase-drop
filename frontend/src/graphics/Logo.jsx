// BRAND LOGO SLOT — exact 0PHASE wordmark supplied by the client (public/brand/). Swap files to update.
export function Wordmark({ className = "h-6", plate = false }) {
  const img = <img src="/brand/0phase-wordmark.png" alt="0PHASE" className={`${plate ? "h-full" : className} w-auto select-none`} draggable="false" />;
  if (!plate) return img;
  return <span className={`inline-flex items-center bg-[var(--cobalt)] px-3 py-2 ${className}`}>{img}</span>;
}

export function Mark({ className = "h-10" }) {
  return <img src="/brand/0phase-mark.png" alt="" aria-hidden="true" className={`${className} w-auto select-none`} draggable="false" />;
}
