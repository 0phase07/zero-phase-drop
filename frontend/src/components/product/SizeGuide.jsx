import { useState } from "react";
import { sizeGuide } from "@/data/site";

const toIn = (v) => (v == null ? null : (v / 2.54).toFixed(1));

export function MeasureDiagram({ className = "" }) {
  return (
    <svg viewBox="0 0 240 230" className={className} fill="none" aria-label="Measurement diagram: A chest, B length, C shoulder, D sleeve">
      <path d="M72 40 L98 28 Q120 44 142 28 L168 40 L214 96 L190 122 L170 104 L171 212 L69 212 L70 104 L50 122 L26 96 Z" stroke="currentColor" strokeWidth="1.2" />
      <g stroke="#3170F5" strokeWidth="1.2">
        <path d="M72 110 H168" /><path d="M72 106 v8 M168 106 v8" />
        <path d="M120 30 V212" strokeDasharray="3 3" />
        <path d="M72 40 L168 40" transform="translate(0 -14)" /><path d="M170 46 L208 92" transform="translate(10 -8)" />
      </g>
      <g fill="#3170F5" fontFamily="JetBrains Mono" fontSize="11">
        <text x="114" y="126">A</text><text x="126" y="170">B</text><text x="114" y="20">C</text><text x="204" y="70">D</text>
      </g>
    </svg>
  );
}

export function SizeGuideContent({ dark = false }) {
  const [unit, setUnit] = useState("cm");
  const sub = dark ? "text-white/65" : "text-black/60";
  const line = dark ? "border-white/15" : "border-black/15";
  return (
    <div className="space-y-10" data-testid="size-guide-content">
      <div className="flex items-center justify-between gap-4">
        <p className={`label ${sub}`}>Garment measurements · flat</p>
        <div className={`inline-flex border ${line}`} role="group" aria-label="Units">
          {["cm", "in"].map((u) => (
            <button key={u} type="button" aria-pressed={unit === u} onClick={() => setUnit(u)} className={`h-9 w-12 label transition-colors ${unit === u ? "bg-[var(--cobalt)] text-white" : "hover:text-[var(--cobalt)]"}`} data-testid={`size-unit-${u}`}>{u}</button>
          ))}
        </div>
      </div>
      <div className="overflow-x-auto" data-lenis-prevent>
        <table className="w-full min-w-[480px] text-left" data-testid="size-guide-table">
          <thead><tr className={`border-b ${line}`}><th className="label py-3 pr-4">Size</th>{sizeGuide.columns.map((c) => <th key={c.key} className="label py-3 pr-4 font-normal">{c.label}</th>)}</tr></thead>
          <tbody>
            {sizeGuide.rows.map((r) => (
              <tr key={r.size} className={`border-b ${line}`}>
                <td className="py-3 pr-4 display-mid text-xl">{r.size}</td>
                {sizeGuide.columns.map((c) => <td key={c.key} className={`py-3 pr-4 font-mono text-sm ${r[c.key] == null ? sub : ""}`}>{r[c.key] == null ? "—" : unit === "cm" ? r[c.key] : toIn(r[c.key])}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
        <p className={`mt-3 text-xs ${sub}`}>“—” = measurement to be provided by 0PHASE. Edit in src/data/site.js → sizeGuide.</p>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <p className="label text-[var(--cobalt)]">How to measure an existing garment</p>
          <ol className="mt-4 space-y-3">{sizeGuide.howTo.map((s, i) => <li key={i} className="flex gap-3 text-sm leading-relaxed"><span className="font-mono text-[var(--cobalt)]">{String(i + 1).padStart(2, "0")}</span>{s}</li>)}</ol>
        </div>
        <MeasureDiagram className="mx-auto w-full max-w-[280px]" />
      </div>
      <div>
        <p className="label text-[var(--cobalt)]">Fit guide</p>
        <div className={`mt-4 grid border-t ${line} md:grid-cols-3`}>
          {sizeGuide.fits.map((f) => <div key={f.name} className={`border-b ${line} py-4 md:border-b-0 md:pr-6`}><p className="display-mid text-2xl">{f.name}</p><p className={`mt-2 text-sm ${sub}`}>{f.text}</p></div>)}
        </div>
        <p className={`mt-4 text-sm ${sub}`}>Between two sizes? For a closer fit choose the smaller size; for more volume choose the larger.</p>
      </div>
    </div>
  );
}
