import { useState } from "react";
import { Check } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Field, SubmitButton, useSubmit } from "@/components/forms/Form";
import { isEmail } from "@/lib/format";
import { usePageMeta } from "@/lib/usePageMeta";

const TOPICS = ["Order support", "Sizing & fit", "Returns & exchanges", "Press & collaborations", "Other"];
const init = { name: "", email: "", order_number: "", topic: TOPICS[0], message: "" };
const validate = (v) => {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Enter your name.";
  if (!isEmail(v.email)) e.email = "Enter a valid email.";
  if (v.message.trim().length < 10) e.message = "Message must be at least 10 characters.";
  return e;
};

export default function Contact() {
  usePageMeta("Contact", "Contact 0PHASE support.");
  const [v, setV] = useState(init);
  const { st, submit, reset } = useSubmit("contact", validate);
  const on = (k) => (e) => setV({ ...v, [k]: e.target.value });
  return (
    <>
      <PageHero index="09" label="Contact" lines={["TALK", "TO US"]} intro="Questions about an order, sizing or collaborations. [Response time placeholder]." />
      <section className="bg-[var(--off)] wrap grid gap-12 pb-24 md:grid-cols-12">
        <aside className="md:col-span-4 space-y-6">
          {[["Email", "[support@0phase.placeholder]"], ["Press", "[press@0phase.placeholder]"], ["Hours", "[Support hours placeholder]"]].map(([k, val]) => <div key={k} className="border-t border-black/15 pt-4"><p className="label text-black/55">{k}</p><p className="mt-1 text-lg">{val}</p></div>)}
        </aside>
        <div className="md:col-span-7 md:col-start-6">
          {st.s === "ok" ? (
            <div role="status" data-testid="contact-success" className="border-t border-black/15 pt-8">
              <p className="flex items-center gap-3 display text-5xl"><Check size={36} className="text-[var(--cobalt)]" /> Sent.</p>
              <p className="mt-4 text-black/70">Thanks, {v.name.split(" ")[0]}. Your message was received (ref. {st.data?.reference}).</p>
              <button type="button" onClick={() => { setV(init); reset(); }} className="btn-ghost mt-8" data-testid="contact-send-another">Send another</button>
            </div>
          ) : (
            <form noValidate onSubmit={(e) => { e.preventDefault(); submit(v); }} className="grid gap-6 md:grid-cols-2" data-testid="contact-form">
              <Field label="Name" error={st.errors.name}><input className="field" value={v.name} onChange={on("name")} aria-invalid={!!st.errors.name} data-testid="contact-name-input" /></Field>
              <Field label="Email" error={st.errors.email}><input type="email" className="field" value={v.email} onChange={on("email")} aria-invalid={!!st.errors.email} data-testid="contact-email-input" /></Field>
              <Field label="Order number (optional)"><input className="field" value={v.order_number} onChange={on("order_number")} data-testid="contact-order-input" /></Field>
              <Field label="Topic"><select className="field" value={v.topic} onChange={on("topic")} data-testid="contact-topic-select">{TOPICS.map((t) => <option key={t}>{t}</option>)}</select></Field>
              <Field label="Message" error={st.errors.message} className="md:col-span-2"><textarea className="field" rows={5} value={v.message} onChange={on("message")} aria-invalid={!!st.errors.message} data-testid="contact-message-input" /></Field>
              {st.s === "error" && <p role="alert" className="md:col-span-2 text-sm text-[#d33]" data-testid="contact-error">{st.t}</p>}
              <div className="md:col-span-2"><SubmitButton loading={st.s === "loading"} testId="contact-submit-button">Send message</SubmitButton></div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
