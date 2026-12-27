import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Lock, ShieldCheck } from "lucide-react";
import { useShop } from "@/store/ShopContext";
import { Field } from "@/components/forms/Form";
import { DiscountField } from "@/components/layout/CartDrawer";
import { ProductVisual } from "@/graphics/ProductVisual";
import { MaskLines } from "@/motion/Reveal";
import { PreviewBanner } from "@/pages/account/Dashboard";
import { paymentMethods } from "@/data/site";
import { formatPrice, isEmail } from "@/lib/format";
import { usePageMeta } from "@/lib/usePageMeta";

// CHECKOUT PREVIEW — visual flow only. In Shopify the bag submits to native checkout (/checkout); no payment is processed here.
const STEPS = ["Contact", "Shipping", "Delivery", "Payment", "Review"];
const DELIVERY = [["standard", "Standard delivery", "[Timing TBA] · rate calculated by Shopify"], ["express", "Express delivery", "[Timing TBA] · rate calculated by Shopify"]];
const init = { email: "", news: false, name: "", phone: "", line1: "", line2: "", city: "", state: "", postcode: "", country: "India", delivery: "standard", payment: "" };

function Summary({ lines, subtotal }) {
  return (
    <aside className="space-y-5 border border-black/10 bg-white p-6 md:sticky md:top-24" data-testid="checkout-summary">
      <p className="label text-black/55">Order summary</p>
      <ul className="space-y-4">{lines.map((l) => <li key={l.handle + l.size} className="flex gap-3"><div className="relative h-20 w-16 shrink-0"><ProductVisual product={l.product} showLabel={false} /><span className="absolute -right-2 -top-2 grid h-5 w-5 place-items-center bg-[var(--ink)] font-mono text-[10px] text-white">{l.qty}</span></div><div className="flex-1"><p className="display-mid text-base">{l.product.title}</p><p className="label text-black/55">Size {l.size}</p></div><span className="font-mono text-sm">{formatPrice(l.product.price == null ? null : l.product.price * l.qty)}</span></li>)}</ul>
      <DiscountField dark={false} />
      <dl className="space-y-2 border-t border-black/10 pt-4 text-sm">
        <div className="flex justify-between"><dt>Subtotal</dt><dd className="font-mono">{subtotal == null ? "At checkout" : formatPrice(subtotal)}</dd></div>
        <div className="flex justify-between"><dt>Shipping</dt><dd className="font-mono">Calculated by Shopify</dd></div>
        <div className="flex justify-between border-t border-black/10 pt-2 font-semibold"><dt>Total</dt><dd className="font-mono">{subtotal == null ? "—" : formatPrice(subtotal)}</dd></div>
      </dl>
      <p className="flex items-center gap-2 text-xs text-black/55"><ShieldCheck size={14} /> Secure payment handled by Shopify Checkout.</p>
    </aside>
  );
}

export default function Checkout() {
  usePageMeta("Checkout");
  const { lines, subtotal } = useShop();
  const nav = useNavigate();
  const [step, setStep] = useState(0);
  const [v, setV] = useState(init);
  const [err, setErr] = useState({});
  const on = (k) => (e) => setV({ ...v, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  const validate = (s) => {
    const x = {};
    if (s === 0 && !isEmail(v.email)) x.email = "Enter a valid email.";
    if (s === 1) ["name", "line1", "city", "postcode", "country"].forEach((k) => { if (!v[k].trim()) x[k] = "Required."; });
    if (s === 1 && v.phone && !/^[+\d\s-]{7,16}$/.test(v.phone)) x.phone = "Enter a valid phone number.";
    if (s === 3 && !v.payment) x.payment = "Choose a payment method.";
    return x;
  };
  const next = () => { const x = validate(step); setErr(x); if (!Object.keys(x).length) setStep((s) => Math.min(4, s + 1)); };
  const place = () => nav("/order/confirmed", { state: { email: v.email, name: v.name, count: lines.reduce((n, l) => n + l.qty, 0) } });

  if (lines.length === 0) {
    return (
      <section className="min-h-[80vh] bg-[var(--paper)] wrap pt-32 pb-24" data-testid="checkout-empty">
        <h1 className="display text-6xl md:text-8xl">Your bag<br /><span className="outline-ink">is empty</span></h1>
        <Link to="/drop" className="btn-solid mt-10" data-testid="checkout-empty-shop-link">Shop the drop</Link>
      </section>
    );
  }
  return (
    <section className="min-h-screen bg-[var(--paper)] wrap pt-24 pb-24 md:pt-28" data-testid="checkout-page">
      <div className="flex items-center justify-between"><h1 className="display text-5xl md:text-6xl">Checkout</h1><span className="flex items-center gap-2 label text-black/55"><Lock size={13} /> Secure</span></div>
      <div className="mt-5 max-w-3xl"><PreviewBanner>Checkout preview — at launch this step is Shopify’s native checkout. No payment details are collected and no order is created here.</PreviewBanner></div>
      <ol className="mt-8 grid grid-cols-5 gap-1" aria-label="Checkout steps">
        {STEPS.map((s, i) => <li key={s}><button type="button" disabled={i > step} onClick={() => setStep(i)} className="w-full text-left" data-testid={`checkout-step-${i}`}><span className={`block h-[3px] ${i <= step ? "bg-[var(--cobalt)]" : "bg-black/15"}`} /><span className={`mt-2 block label !text-[10px] sm:!text-[11px] ${i === step ? "text-[var(--ink)]" : "text-black/45"}`}>{String(i + 1).padStart(2, "0")} <span className="hidden sm:inline">{s}</span></span></button></li>)}
      </ol>
      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }} className="lg:col-span-7">
          <h2 className="mb-6 display-mid text-3xl">{STEPS[step]}</h2>
          {step === 0 && (
            <div className="space-y-6" data-testid="checkout-contact">
              <div className="flex flex-wrap items-center gap-3 border border-black/15 bg-white p-4 text-sm"><span>Have an account?</span><Link to="/account/login" className="label link-u text-[var(--cobalt)]" data-testid="checkout-login-link">Sign in</Link><span className="text-black/50">or continue as guest</span></div>
              <Field label="Email" error={err.email}><input type="email" autoComplete="email" className="field" value={v.email} onChange={on("email")} aria-invalid={!!err.email} data-testid="checkout-email-input" /></Field>
              <label className="flex items-center gap-3 text-sm"><input type="checkbox" checked={v.news} onChange={on("news")} className="h-4 w-4 accent-[var(--cobalt)]" /> Email me drop news</label>
            </div>
          )}
          {step === 1 && (
            <div className="grid gap-6 sm:grid-cols-2" data-testid="checkout-shipping">
              {[["name", "Full name", 2], ["phone", "Phone (optional)", 2], ["line1", "Address", 2], ["line2", "Apartment, suite (optional)", 2], ["city", "City", 1], ["state", "State", 1], ["postcode", "PIN / Postcode", 1], ["country", "Country", 1]].map(([k, l, span]) => <Field key={k} label={l} error={err[k]} className={span === 2 ? "sm:col-span-2" : ""}><input className="field" value={v[k]} onChange={on(k)} aria-invalid={!!err[k]} data-testid={`checkout-${k}-input`} /></Field>)}
            </div>
          )}
          {step === 2 && (
            <div className="space-y-3" role="radiogroup" data-testid="checkout-delivery">
              {DELIVERY.map(([k, t, s]) => <label key={k} className={`flex cursor-pointer items-center justify-between border p-5 transition-colors ${v.delivery === k ? "border-[var(--ink)] bg-white" : "border-black/15 hover:border-[var(--cobalt)]"}`}><span className="flex items-center gap-3"><input type="radio" name="delivery" value={k} checked={v.delivery === k} onChange={on("delivery")} className="accent-[var(--cobalt)]" data-testid={`delivery-${k}`} /><span><span className="block font-medium">{t}</span><span className="text-sm text-black/55">{s}</span></span></span><span className="font-mono text-sm">TBA</span></label>)}
            </div>
          )}
          {step === 3 && (
            <div className="space-y-3" role="radiogroup" data-testid="checkout-payment">
              {paymentMethods.map((p) => <label key={p} className={`flex cursor-pointer items-center gap-3 border p-5 transition-colors ${v.payment === p ? "border-[var(--ink)] bg-white" : "border-black/15 hover:border-[var(--cobalt)]"}`}><input type="radio" name="payment" value={p} checked={v.payment === p} onChange={on("payment")} className="accent-[var(--cobalt)]" data-testid={`payment-${p.replace(/\W/g, "")}`} />{p}</label>)}
              {err.payment && <p role="alert" className="text-sm text-[#d33]" data-testid="payment-error">{err.payment}</p>}
              <p className="text-sm text-black/55">Card and UPI details are entered on Shopify’s secure checkout — never on this page.</p>
            </div>
          )}
          {step === 4 && (
            <dl className="divide-y divide-black/10 border-y border-black/10" data-testid="checkout-review">
              {[["Contact", v.email, 0], ["Ship to", `${v.name}, ${v.line1}${v.line2 ? `, ${v.line2}` : ""}, ${v.city} ${v.postcode}, ${v.country}`, 1], ["Delivery", DELIVERY.find((d) => d[0] === v.delivery)[1], 2], ["Payment", v.payment, 3]].map(([k, val, s]) => <div key={k} className="flex items-start justify-between gap-4 py-4"><dt className="label w-24 shrink-0 text-black/55">{k}</dt><dd className="flex-1 text-sm">{val}</dd><button type="button" onClick={() => setStep(s)} className="label link-u">Edit</button></div>)}
            </dl>
          )}
          <div className="mt-8 flex items-center justify-between gap-4">
            {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="label link-u" data-testid="checkout-back-button">← Back</button> : <Link to="/cart" className="label link-u">← Bag</Link>}
            {step < 4 ? <button type="button" onClick={next} className="btn-solid h-14 px-10" data-testid="checkout-continue-button">Continue</button> : <button type="button" onClick={place} className="btn-cobalt h-14 px-10" data-testid="checkout-place-order-button">Place order (preview)</button>}
          </div>
        </motion.div>
        <div className="lg:col-span-4 lg:col-start-9"><Summary lines={lines} subtotal={subtotal} /></div>
      </div>
    </section>
  );
}

export function OrderConfirmed() {
  usePageMeta("Thank you");
  const { state } = useLocation();
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-[var(--cobalt)] wrap pt-28 pb-20 text-white" data-testid="order-confirmed-page">
      <div className="halftone absolute inset-0 opacity-30" style={{ WebkitMaskImage: "linear-gradient(0deg,#000,transparent 70%)", maskImage: "linear-gradient(0deg,#000,transparent 70%)" }} />
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 180, damping: 14, delay: 0.2 }} className="relative grid h-16 w-16 place-items-center rounded-full bg-white text-[var(--cobalt)]"><Check size={30} /></motion.div>
      <MaskLines as="h1" animateNow delay={0.3} lines={["THANK", "YOU."]} className="relative mt-8 display text-[22vw] md:text-[13vw]" lineClassName={(i) => (i === 1 ? "outline-white" : "")} />
      <div className="relative mt-8 grid gap-8 md:grid-cols-12">
        <div className="md:col-span-6 space-y-4">
          <p className="text-xl">{state?.name ? `${state.name.split(" ")[0]}, welcome` : "Welcome"} to the next phase.</p>
          <p className="border border-white/40 px-4 py-3 text-sm" data-testid="order-confirmed-preview-note">Preview — this is the order-success design. No order was placed and no payment was taken. At launch Shopify shows the real order number and sends the confirmation email{state?.email ? ` to ${state.email}` : ""}.</p>
        </div>
        <dl className="md:col-span-4 md:col-start-9 border-t border-white/30">{[["Order", "#————"], ["Items", state?.count ?? "—"], ["Confirmation", "By email"]].map(([k, val]) => <div key={k} className="flex justify-between border-b border-white/30 py-3"><dt className="label text-white/70">{k}</dt><dd className="font-mono">{val}</dd></div>)}</dl>
      </div>
      <div className="relative mt-12 flex flex-wrap gap-3"><Link to="/drop" className="inline-flex h-14 items-center bg-white px-8 label-sm font-semibold text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white" data-testid="order-confirmed-shop-link">Continue shopping</Link><Link to="/track-order" className="inline-flex h-14 items-center border border-white px-8 label-sm font-semibold hover:bg-white hover:text-[var(--ink)]" data-testid="order-confirmed-track-link">Track order</Link></div>
    </section>
  );
}
