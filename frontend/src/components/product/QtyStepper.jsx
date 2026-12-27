import { Minus, Plus } from "lucide-react";

export function QtyStepper({ value, onChange, min = 1, max = 10, testId = "qty", small = false }) {
  const h = small ? "h-9 w-9" : "h-12 w-12";
  return (
    <div className="inline-flex items-center border border-current/20" style={{ borderColor: "color-mix(in srgb, currentColor 22%, transparent)" }} data-testid={testId}>
      <button type="button" aria-label="Decrease quantity" className={`${h} grid place-items-center transition-colors hover:bg-[var(--cobalt)] hover:text-white active:scale-90 disabled:opacity-30`} disabled={value <= min} onClick={() => onChange(value - 1)} data-testid={`${testId}-decrease`}><Minus size={14} /></button>
      <span className={`${small ? "w-8" : "w-12"} text-center font-mono text-sm`} aria-live="polite" data-testid={`${testId}-value`}>{value}</span>
      <button type="button" aria-label="Increase quantity" className={`${h} grid place-items-center transition-colors hover:bg-[var(--cobalt)] hover:text-white active:scale-90 disabled:opacity-30`} disabled={value >= max} onClick={() => onChange(value + 1)} data-testid={`${testId}-increase`}><Plus size={14} /></button>
    </div>
  );
}
