import { useState } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { useShop } from "@/store/ShopContext";
import { ProductVisual } from "@/graphics/ProductVisual";
import { QtyStepper } from "@/components/product/QtyStepper";
import { formatPrice } from "@/lib/format";
import { useLenisLock } from "@/motion/useLenisLock";

export function DiscountField({ dark = true }) {
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState(null);
  const submit = (e) => {
    e.preventDefault();
    const c = code.trim().toUpperCase();
    if (!/^[A-Z0-9-_]{3,32}$/.test(c)) return setMsg({ ok: false, t: "Enter a valid code (3–32 letters or numbers)." });
    setMsg({ ok: true, t: `“${c}” saved. Codes are validated and applied by Shopify at checkout.` });
  };
  return (
    <form onSubmit={submit} className="space-y-2" noValidate data-testid="discount-form">
      <div className="flex items-end gap-3">
        <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Discount code" aria-label="Discount code" aria-invalid={msg && !msg.ok} className="field" data-testid="discount-input" />
        <button type="submit" className={`${dark ? "btn-cobalt" : "btn-solid"} h-11 shrink-0 px-4`} data-testid="discount-apply-button">Apply</button>
      </div>
      {msg && <p role="status" className={`text-xs ${msg.ok ? (dark ? "text-white/70" : "text-black/70") : "text-[#ff6b6b]"}`} data-testid="discount-message">{msg.t}</p>}
    </form>
  );
}

export function CheckoutNotice({ dark = true }) {
  const [shown, setShown] = useState(false);
  return (
    <div>
      <button type="button" className={`${dark ? "btn-cobalt" : "btn-solid"} w-full h-14`} onClick={() => setShown(true)} data-testid="checkout-button">Checkout</button>
      {shown && <p role="status" className={`mt-3 text-xs leading-relaxed ${dark ? "text-white/70" : "text-black/70"}`} data-testid="checkout-notice">Checkout is handled by Shopify and is not connected in this prototype. No payment has been taken.</p>}
    </div>
  );
}

export function CartLine({ line, dark, onNavigate }) {
  const { setQty, remove } = useShop();
  const { product: p, size, qty } = line;
  return (
    <li className={`flex gap-4 py-5 border-b ${dark ? "border-white/10" : "border-black/10"}`} data-testid={`cart-line-${p.handle}-${size}`}>
      <Link to={`/products/${p.handle}`} onClick={onNavigate} className="h-28 w-[88px] shrink-0"><ProductVisual product={p} showLabel={false} /></Link>
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div className="flex justify-between gap-2">
          <div>
            <Link to={`/products/${p.handle}`} onClick={onNavigate} className="display-mid text-lg leading-none hover:text-[var(--cobalt)]">{p.title}</Link>
            <p className={`label mt-2 ${dark ? "text-white/60" : "text-black/60"}`}>Size {size} · {p.type}</p>
          </div>
          <button type="button" aria-label={`Remove ${p.title}`} onClick={() => remove(p.handle, size)} className="h-8 w-8 grid place-items-center hover:text-[var(--cobalt)]" data-testid={`cart-remove-${p.handle}-${size}`}><X size={16} /></button>
        </div>
        <div className="flex items-center justify-between">
          <QtyStepper small value={qty} min={0} onChange={(v) => setQty(p.handle, size, v)} testId={`cart-qty-${p.handle}-${size}`} />
          <span className="font-mono text-sm">{formatPrice(p.price == null ? null : p.price * qty)}</span>
        </div>
      </div>
    </li>
  );
}

export function CartDrawer() {
  const { lines, count, subtotal, cartOpen, setCartOpen } = useShop();
  useLenisLock(cartOpen);
  const close = () => setCartOpen(false);
  return (
    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 border-l border-white/10 bg-[var(--ink)] p-0 text-white sm:max-w-[460px] [&>button]:text-white [&>button]:top-6" data-testid="cart-drawer">
        <div className="border-b border-white/10 px-6 py-5">
          <SheetTitle className="display text-4xl text-white">Cart <span className="text-[var(--cobalt)]">({count})</span></SheetTitle>
          <SheetDescription className="label mt-2 text-white/50">Prototype cart — saved on this device</SheetDescription>
        </div>
        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col justify-center px-6" data-testid="cart-empty-state">
            <p className="display text-7xl outline-white">Empty.</p>
            <p className="mt-4 text-white/70">Nothing here yet. The next phase starts with one piece.</p>
            <Link to="/shop" onClick={close} className="btn-cobalt mt-8 self-start" data-testid="cart-empty-shop-link">Shop all</Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-6" data-lenis-prevent>{lines.map((l) => <CartLine key={l.handle + l.size} line={l} dark onNavigate={close} />)}</ul>
            <div className="space-y-5 border-t border-white/10 px-6 py-6">
              <DiscountField />
              <div className="flex items-baseline justify-between"><span className="label text-white/60">Subtotal</span><span className="font-mono" data-testid="cart-subtotal">{subtotal == null ? "Calculated at checkout" : formatPrice(subtotal)}</span></div>
              <p className="text-xs text-white/50">Shipping and taxes calculated at checkout. [Shipping info placeholder]</p>
              <CheckoutNotice />
              <Link to="/cart" onClick={close} className="block text-center label link-u text-white/80" data-testid="cart-view-full-link">View full cart</Link>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
