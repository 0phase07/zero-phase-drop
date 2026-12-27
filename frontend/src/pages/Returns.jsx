import { useState } from "react";
import { Check } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Field, SubmitButton, useSubmit } from "@/components/forms/Form";
import { PolicySections } from "@/pages/Policy";
import { policies, sizes } from "@/data/site";
import { products } from "@/data/products";
import { isEmail } from "@/lib/format";
import { usePageMeta } from "@/lib/usePageMeta";

const REASONS = ["Too small", "Too big", "Not as expected", "Changed my mind", "Faulty or damaged", "Wrong item received", "Other"];
const init = { order_number: "", email: "", product_handle: "", size: "", request_type: "return", exchange_size: "", reason: "", notes: "" };
const validate = (v) => {
  const e = {};
  if (!/^[#A-Za-z0-9-]{3,20}$/.test(v.order_number.trim())) e.order_number = "Enter your order number (e.g. #1001).";
  if (!isEmail(v.email)) e.email = "Enter the email used for the order.";
  if (!v.product_handle) e.product_handle = "Select the item.";
  if (!v.reason) e.reason = "Select a reason.";
  if (v.request_type === "exchange" && !v.exchange_size) e.exchange_size = "Select the size you want instead.";
  return e;
};

export default function Returns() {
  usePageMeta("Returns & exchanges", "Start a 0PHASE return or exchange.");
  const [v, setV] = useState(init);
  const { st, submit, reset } = useSubmit("returns", validate);
  const on = (k) => (e) => setV({ ...v, [k]: e.target.value });
  return (
    <>
      <PageHero index="11" label="Returns & exchanges" lines={policies.returns.lines} intro="Start a request below. Policy terms shown here are placeholders until 0PHASE confirms them." />
      <section className="bg-[var(--off)] wrap grid gap-14 pb-24 md:grid-cols-12">
        <div className="md:col-span-7" id="request">
          <p className="label mb-6 text-[var(--cobalt)]">/ Request form</p>
          {st.s === "ok" ? (
            <div role="status" className="border-t border-black/15 pt-8" data-testid="returns-success">
              <p className="flex items-center gap-3 display text-5xl"><Check size={36} className="text-[var(--cobalt)]" /> Received.</p>
              <p className="mt-4 text-black/70">Your {v.request_type} request was logged with reference <span className="font-mono text-[var(--ink)]" data-testid="returns-reference">{st.data?.reference}</span>. Next steps will be confirmed by the 0PHASE team. [Process placeholder]</p>
              <button type="button" className="btn-ghost mt-8" onClick={() => { setV(init); reset(); }} data-testid="returns-new-request">New request</button>
            </div>
          ) : (
            <form noValidate onSubmit={(e) => { e.preventDefault(); submit(v); }} className="grid gap-6 md:grid-cols-2" data-testid="returns-form">
              <Field label="Order number" error={st.errors.order_number}><input className="field" placeholder="#1001" value={v.order_number} onChange={on("order_number")} aria-invalid={!!st.errors.order_number} data-testid="returns-order-input" /></Field>
              <Field label="Email" error={st.errors.email}><input type="email" className="field" value={v.email} onChange={on("email")} aria-invalid={!!st.errors.email} data-testid="returns-email-input" /></Field>
              <Field label="Item" error={st.errors.product_handle}><select className="field" value={v.product_handle} onChange={on("product_handle")} aria-invalid={!!st.errors.product_handle} data-testid="returns-product-select"><option value="">Select item</option>{products.map((p) => <option key={p.handle} value={p.handle}>{p.title} — {p.type}</option>)}</select></Field>
              <Field label="Size ordered"><select className="field" value={v.size} onChange={on("size")} data-testid="returns-size-select"><option value="">Select</option>{[...sizes, "ONE SIZE"].map((s) => <option key={s}>{s}</option>)}</select></Field>
              <fieldset className="md:col-span-2">
                <legend className="label opacity-60">Request</legend>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {["return", "exchange"].map((t) => <button key={t} type="button" aria-pressed={v.request_type === t} onClick={() => setV({ ...v, request_type: t })} className={`h-14 border display-mid text-xl transition-colors ${v.request_type === t ? "border-[var(--ink)] bg-[var(--ink)] text-white" : "border-black/20 hover:border-[var(--cobalt)]"}`} data-testid={`returns-type-${t}`}>{t}</button>)}
                </div>
              </fieldset>
              {v.request_type === "exchange" && <Field label="Exchange for size" error={st.errors.exchange_size}><select className="field" value={v.exchange_size} onChange={on("exchange_size")} aria-invalid={!!st.errors.exchange_size} data-testid="returns-exchange-size-select"><option value="">Select</option>{sizes.map((s) => <option key={s}>{s}</option>)}</select></Field>}
              <Field label="Reason" error={st.errors.reason}><select className="field" value={v.reason} onChange={on("reason")} aria-invalid={!!st.errors.reason} data-testid="returns-reason-select"><option value="">Select reason</option>{REASONS.map((r) => <option key={r}>{r}</option>)}</select></Field>
              <Field label="Notes (optional)" className="md:col-span-2"><textarea className="field" rows={3} value={v.notes} onChange={on("notes")} data-testid="returns-notes-input" /></Field>
              {st.s === "error" && <p role="alert" className="md:col-span-2 text-sm text-[#d33]" data-testid="returns-error">{st.t}</p>}
              <div className="md:col-span-2"><SubmitButton loading={st.s === "loading"} testId="returns-submit-button">Submit request</SubmitButton></div>
            </form>
          )}
        </div>
        <div className="md:col-span-4 md:col-start-9"><p className="label mb-6 text-black/55">/ Policy</p><PolicySections sections={policies.returns.sections} /></div>
      </section>
    </>
  );
}
