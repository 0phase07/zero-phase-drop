import { Garment, tone } from "@/graphics/Garment";

// PRODUCT IMAGE SLOT — renders product.images[view] when provided, otherwise a branded placeholder.
export function ProductVisual({ product, view = 0, className = "", showLabel = true, zoom }) {
  const img = product?.images?.[view];
  const t = tone(product?.tone);
  if (img) return <img src={img} alt={`${product.title} — view ${view + 1}`} loading="lazy" className={`h-full w-full object-cover ${className}`} style={zoom} />;
  const back = view % 2 === 1;
  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`} style={{ background: t.bg }} role="img" aria-label={`${product?.title} image placeholder (${back ? "back" : "front"})`}>
      <div className="absolute inset-0" style={{ backgroundImage: `radial-gradient(${t.dot} 1px, transparent 1.3px)`, backgroundSize: "7px 7px", WebkitMaskImage: back ? "linear-gradient(0deg,#000,transparent 70%)" : "radial-gradient(circle at 50% 120%, #000 10%, transparent 65%)", maskImage: back ? "linear-gradient(0deg,#000,transparent 70%)" : "radial-gradient(circle at 50% 120%, #000 10%, transparent 65%)" }} />
      <div className="absolute inset-0 flex items-center justify-center" style={zoom}>
        <Garment type={product?.silhouette} color={t.stroke} back={back} className="h-[62%] w-[62%]" />
      </div>
      {showLabel && (
        <>
          <span className="label absolute left-3 top-3 hidden !text-[10px] md:block" style={{ color: t.text }}>IMG SLOT · {product?.handle}-{back ? "back" : "front"}</span>
          <span className="label absolute bottom-3 right-3 hidden !text-[10px] md:block" style={{ color: t.text }}>{back ? "B" : "A"}/02</span>
        </>
      )}
    </div>
  );
}
