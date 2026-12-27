export function Marquee({ items, className = "", itemClassName = "", duration = 70, sep = "✦", testId }) {
  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((t, i) => (
        <span key={i} className={`flex items-center ${itemClassName}`}>
          <span className="px-[0.35em]">{t}</span>
          <span className="px-[0.35em] text-[0.45em] opacity-70" aria-hidden="true">{sep}</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`} data-testid={testId} aria-label={items.join(" — ")}>
      <div className="marquee-track flex" style={{ "--dur": `${duration}s` }} aria-hidden="true">
        {row}
        {row}
      </div>
    </div>
  );
}
