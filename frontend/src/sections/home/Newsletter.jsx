import { useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { postForm, errorMessage } from "@/lib/api";
import { isEmail } from "@/lib/format";
import { MaskLines } from "@/motion/Reveal";

export function NewsletterForm({ source = "home", compact = false }) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [st, setSt] = useState({ s: "idle" });
  const submit = async (e) => {
    e.preventDefault();
    if (!isEmail(email)) return setSt({ s: "error", t: "Enter a valid email address." });
    if (!consent) return setSt({ s: "error", t: "Please agree to receive emails." });
    setSt({ s: "loading" });
    try {
      const r = await postForm("newsletter", { email: email.trim(), source, consent });
      setSt({ s: "ok", t: r?.already ? "You’re already on the list." : "You’re on the list." });
    } catch (err) {
      setSt({ s: "error", t: errorMessage(err) });
    }
  };
  if (st.s === "ok") {
    return (
      <div role="status" data-testid={`newsletter-success-${source}`}>
        <p className="flex items-center gap-3 display-mid text-3xl"><Check /> {st.t}</p>
        <p className="mt-3 text-sm opacity-80">First-order offer: [X% placeholder]. The welcome email will be sent once an email platform (e.g. Shopify Email / Klaviyo) is connected.</p>
      </div>
    );
  }
  return (
    <form onSubmit={submit} noValidate className="space-y-4" data-testid={`newsletter-form-${source}`}>
      <div className="flex items-end gap-3">
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" aria-label="Email address" aria-invalid={st.s === "error"} className={`field ${compact ? "" : "!h-14 !text-xl"}`} data-testid={`newsletter-email-${source}`} />
        <button type="submit" disabled={st.s === "loading"} className="inline-flex h-12 shrink-0 items-center gap-2 bg-white px-5 label-sm font-semibold text-[var(--ink)] transition-[background-color,color,transform] hover:bg-[var(--ink)] hover:text-white active:scale-95" data-testid={`newsletter-submit-${source}`}>
          {st.s === "loading" ? <Loader2 size={16} className="animate-spin" /> : <>Join <ArrowRight size={15} /></>}
        </button>
      </div>
      <label className="flex cursor-pointer items-start gap-3 text-xs opacity-85">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[var(--ink)]" data-testid={`newsletter-consent-${source}`} />
        I agree to receive 0PHASE emails. Unsubscribe anytime. See the privacy policy.
      </label>
      {st.s === "error" && <p role="alert" className="text-sm font-medium text-[#ffd0d0]" data-testid={`newsletter-error-${source}`}>{st.t}</p>}
    </form>
  );
}

export function Newsletter() {
  return (
    <section data-testid="section-newsletter" className="relative overflow-hidden bg-[var(--cobalt)] text-white wrap py-24 md:py-36">
      <div className="halftone absolute inset-0 opacity-30" style={{ WebkitMaskImage: "linear-gradient(0deg,#000,transparent 60%)", maskImage: "linear-gradient(0deg,#000,transparent 60%)" }} />
      <div className="relative grid gap-12 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <p className="label mb-6 text-white/80">/12 — Newsletter · first-order offer</p>
          <MaskLines lines={["JOIN THE", "NEXT", "PHASE."]} className="display text-[14vw] md:text-[9.5vw]" lineClassName={(i) => (i === 1 ? "outline-white" : i === 2 ? "text-[var(--ink)]" : "")} />
        </div>
        <div className="md:col-span-5">
          <p className="mb-8 text-lg text-white/90">Early access to drops and [X% placeholder] off your first order.</p>
          <NewsletterForm source="home" />
        </div>
      </div>
    </section>
  );
}
