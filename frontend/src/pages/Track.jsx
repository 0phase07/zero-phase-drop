import { useState } from "react";
import { Link } from "react-router-dom";
import { PackageSearch } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Field } from "@/components/forms/Form";
import { isEmail } from "@/lib/format";
import { usePageMeta } from "@/lib/usePageMeta";

// ORDER TRACKING — interface only. In Shopify, link to the customer order status page / a tracking app.
export default function Track() {
  usePageMeta("Track order", "Track your 0PHASE order.");
  const [v, setV] = useState({ order: "", email: "" });
  const [err, setErr] = useState({});
  const [done, setDone] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (!/^[#A-Za-z0-9-]{3,20}$/.test(v.order.trim())) x.order = "Enter your order number (e.g. #1001).";
    if (!isEmail(v.email)) x.email = "Enter the email used for the order.";
    setErr(x);
    setDone(Object.keys(x).length === 0);
  };
  return (
    <>
      <PageHero index="12" label="Order tracking" lines={["TRACK", "ORDER"]} intro="Enter your order details. Live tracking appears here once the store is connected to Shopify." />
      <section className="bg-[var(--off)] wrap grid gap-12 pb-24 md:grid-cols-12">
        <form noValidate onSubmit={submit} className="grid gap-6 md:col-span-6" data-testid="track-form">
          <Field label="Order number" error={err.order}><input className="field" placeholder="#1001" value={v.order} onChange={(e) => { setV({ ...v, order: e.target.value }); setDone(false); }} aria-invalid={!!err.order} data-testid="track-order-input" /></Field>
          <Field label="Email" error={err.email}><input type="email" className="field" value={v.email} onChange={(e) => { setV({ ...v, email: e.target.value }); setDone(false); }} aria-invalid={!!err.email} data-testid="track-email-input" /></Field>
          <button type="submit" className="btn-solid h-14 md:w-auto md:justify-self-start md:px-10" data-testid="track-submit-button">Track</button>
        </form>
        <div className="md:col-span-5 md:col-start-8">
          {done ? (
            <div role="status" className="border border-[var(--cobalt)] p-6" data-testid="track-not-connected">
              <PackageSearch className="text-[var(--cobalt)]" />
              <p className="mt-4 display-mid text-2xl">Tracking not connected</p>
              <p className="mt-2 text-black/70">Order lookups require the Shopify store connection, which isn’t live yet — so no status is shown for {v.order.trim()}. Need help now? <Link to="/contact" className="underline">Contact support</Link>.</p>
            </div>
          ) : (
            <ol className="border-t border-black/15">{["Order placed", "Processing", "Shipped", "Delivered"].map((s, i) => <li key={s} className="flex items-center justify-between border-b border-black/15 py-4"><span className="display-mid text-xl text-black/40">{s}</span><span className="font-mono text-xs text-black/40">0{i + 1}</span></li>)}</ol>
          )}
        </div>
      </section>
    </>
  );
}
