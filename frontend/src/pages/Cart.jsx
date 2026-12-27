import { Link } from "react-router-dom";
import { useShop } from "@/store/ShopContext";
import { PageHero } from "@/components/layout/PageHero";
import { CartLine, DiscountField, CheckoutNotice } from "@/components/layout/CartDrawer";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { paymentMethods } from "@/data/site";
import { usePageMeta } from "@/lib/usePageMeta";

export default function Cart() {
  usePageMeta("Bag");
  const { lines, count, subtotal } = useShop();
  const recs = products.filter((p) => !lines.some((l) => l.handle === p.handle)).slice(0, 4);
  return (
    <>
      <PageHero index="13" label={`Bag — ${count} items`} lines={lines.length ? ["YOUR", "BAG"] : ["EMPTY", "BAG"]} />
      <section className="bg-[var(--off)] wrap pb-20" data-testid="cart-page">
        {lines.length === 0 ? (
          <div data-testid="cart-page-empty"><p className="text-black/70">Your bag is empty.</p><Link to="/drop" className="btn-solid mt-6" data-testid="cart-page-shop-link">Shop the drop</Link></div>
        ) : (
          <div className="grid gap-12 md:grid-cols-12">
            <ul className="md:col-span-7 border-t border-black/10">{lines.map((l) => <CartLine key={l.handle + l.size} line={l} />)}</ul>
            <aside className="md:col-span-4 md:col-start-9 space-y-6 md:sticky md:top-28 self-start">
              <div className="flex items-baseline justify-between border-b border-black/15 pb-4"><span className="label text-black/60">Subtotal</span><span className="font-mono" data-testid="cart-page-subtotal">{subtotal == null ? "Calculated at checkout" : formatPrice(subtotal)}</span></div>
              <DiscountField dark={false} />
              <p className="text-xs text-black/60">Shipping, taxes and discounts are calculated by Shopify at checkout. Accepted: {paymentMethods.join(", ")}.</p>
              <CheckoutNotice dark={false} />
            </aside>
          </div>
        )}
      </section>
      <section className="bg-[var(--off)] wrap pb-24" data-testid="cart-recommendations">
        <p className="label mb-6 text-black/55">Recommended</p>
        <div className="grid grid-cols-2 gap-x-3 gap-y-12 md:grid-cols-4 md:gap-x-5">{recs.map((p, i) => <ProductCard key={p.handle} product={p} index={i} />)}</div>
      </section>
    </>
  );
}
