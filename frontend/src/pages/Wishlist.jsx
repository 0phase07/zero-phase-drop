import { Link } from "react-router-dom";
import { useShop } from "@/store/ShopContext";
import { products } from "@/data/products";
import { PageHero } from "@/components/layout/PageHero";
import { ProductCard } from "@/components/product/ProductCard";
import { usePageMeta } from "@/lib/usePageMeta";

export default function Wishlist() {
  usePageMeta("Wishlist");
  const { wishlist } = useShop();
  const list = wishlist.map((h) => products.find((p) => p.handle === h)).filter(Boolean);
  return (
    <>
      <PageHero index="15" label={`Wishlist — ${list.length}`} lines={["SAVED", "PIECES"]} intro="Saved on this device. In Shopify this can sync to customer accounts via a wishlist app." />
      <section className="bg-[var(--off)] wrap pb-24" data-testid="wishlist-page">
        {list.length === 0 ? (
          <div data-testid="wishlist-empty-state"><p className="text-black/70">Nothing saved yet. Tap the heart on any piece.</p><Link to="/shop" className="btn-solid mt-6" data-testid="wishlist-shop-link">Shop all</Link></div>
        ) : (
          <div className="grid grid-cols-2 gap-x-3 gap-y-12 md:grid-cols-4 md:gap-x-5">{list.map((p, i) => <ProductCard key={p.handle} product={p} index={i} />)}</div>
        )}
      </section>
    </>
  );
}
