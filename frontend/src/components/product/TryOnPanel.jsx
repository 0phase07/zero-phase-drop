import { useEffect, useRef, useState } from "react";
import { Upload, AlertTriangle, Loader2, ImageOff } from "lucide-react";
import { generateTryOn, tryOnConnected, TryOnNotConnected } from "@/lib/tryon";
import { products } from "@/data/products";
import { ProductVisual } from "@/graphics/ProductVisual";

const MAX = 8 * 1024 * 1024;

export function TryOnPanel({ initialHandle }) {
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [handle, setHandle] = useState(initialHandle || products[0].handle);
  const [size, setSize] = useState("");
  const [state, setState] = useState({ s: "idle" });
  const input = useRef(null);
  const product = products.find((p) => p.handle === handle);

  useEffect(() => { return () => { if (preview) URL.revokeObjectURL(preview); }; }, [preview]);

  const onFile = (f) => {
    if (!f) return;
    if (!/^image\/(jpeg|png|webp)$/.test(f.type)) return setState({ s: "error", t: "Use a JPG, PNG or WEBP photo." });
    if (f.size > MAX) return setState({ s: "error", t: "Photo must be under 8 MB." });
    setPhoto(f);
    setPreview(URL.createObjectURL(f));
    setState({ s: "idle" });
  };
  const run = async () => {
    if (!photo) return setState({ s: "error", t: "Upload a photo first." });
    if (!size) return setState({ s: "error", t: "Select a size." });
    setState({ s: "loading" });
    try {
      const r = await generateTryOn({ photo, productHandle: handle, size });
      setState({ s: "done", url: r?.imageUrl });
    } catch (e) {
      setState(e instanceof TryOnNotConnected ? { s: "offline" } : { s: "error", t: e.message });
    }
  };

  return (
    <div className="grid gap-8 md:grid-cols-2" data-testid="tryon-panel">
      <div className="space-y-6">
        {!tryOnConnected && <p className="inline-flex items-center gap-2 border border-[var(--cobalt)] px-3 py-2 label text-[var(--cobalt)]" data-testid="tryon-not-connected-badge"><span className="h-1.5 w-1.5 bg-[var(--cobalt)] blink" /> Provider not connected</p>}
        <ol className="space-y-2 text-sm text-white/75">
          <li><span className="font-mono text-[var(--cobalt)]">01</span> Upload a well-lit, full-body photo facing the camera.</li>
          <li><span className="font-mono text-[var(--cobalt)]">02</span> Choose the piece and your size.</li>
          <li><span className="font-mono text-[var(--cobalt)]">03</span> Generate. Results are a visual approximation, not a fit guarantee.</li>
        </ol>
        <button type="button" onClick={() => input.current?.click()} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); onFile(e.dataTransfer.files?.[0]); }} className="flex w-full flex-col items-center justify-center gap-3 border border-dashed border-white/30 py-10 transition-colors hover:border-[var(--cobalt)] hover:bg-white/5" data-testid="tryon-upload-button">
          <Upload size={22} /><span className="label">{photo ? photo.name : "Upload or drop photo"}</span><span className="text-xs text-white/50">JPG · PNG · WEBP — max 8 MB. Stays on your device until a provider is connected.</span>
        </button>
        <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} data-testid="tryon-file-input" />
        <div className="grid grid-cols-2 gap-4">
          <label className="block"><span className="label text-white/60">Piece</span>
            <select value={handle} onChange={(e) => { setHandle(e.target.value); setSize(""); }} className="field mt-1" data-testid="tryon-product-select">{products.map((p) => <option key={p.handle} value={p.handle}>{p.title}</option>)}</select>
          </label>
          <label className="block"><span className="label text-white/60">Size</span>
            <select value={size} onChange={(e) => setSize(e.target.value)} className="field mt-1" data-testid="tryon-size-select"><option value="">Select</option>{product.variants.map((v) => <option key={v.id} value={v.id}>{v.title}</option>)}</select>
          </label>
        </div>
        <button type="button" onClick={run} disabled={state.s === "loading"} className="btn-cobalt w-full h-14" data-testid="tryon-generate-button">{state.s === "loading" ? <><Loader2 size={16} className="animate-spin" /> Processing</> : "Generate try-on"}</button>
        {state.s === "error" && <p role="alert" className="flex items-center gap-2 text-sm text-[#ff7b7b]" data-testid="tryon-error"><AlertTriangle size={16} />{state.t}</p>}
      </div>
      <div className="relative aspect-[3/4] overflow-hidden border border-white/15 bg-white/5" data-testid="tryon-result">
        {preview ? <img src={preview} alt="Your uploaded photo" className="h-full w-full object-cover" /> : <div className="absolute inset-0 opacity-60"><ProductVisual product={product} /></div>}
        <span className="absolute left-3 top-3 bg-black/70 px-2 py-1 label !text-[10px]">{preview ? "Your photo — original, unedited" : "Selected piece"}</span>
        {state.s === "loading" && <div className="absolute inset-0 grid place-items-center bg-black/60"><Loader2 className="animate-spin" /></div>}
        {state.s === "offline" && (
          <div className="absolute inset-x-0 bottom-0 bg-[#08080a]/95 p-5" role="status" data-testid="tryon-offline-state">
            <p className="flex items-center gap-2 label text-[var(--cobalt)]"><ImageOff size={14} /> No result generated</p>
            <p className="mt-2 text-sm text-white/80">Virtual try-on needs an external provider, which is not connected yet. Your photo was not uploaded anywhere.</p>
          </div>
        )}
        {state.s === "done" && state.url && <img src={state.url} alt="Try-on result" className="absolute inset-0 h-full w-full object-cover" />}
      </div>
    </div>
  );
}
