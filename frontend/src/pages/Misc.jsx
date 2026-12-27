import { Link } from "react-router-dom";
import { PageHero } from "@/components/layout/PageHero";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { SizeGuideContent } from "@/components/product/SizeGuide";
import { faq } from "@/data/site";
import { usePageMeta } from "@/lib/usePageMeta";

export function FAQ() {
  usePageMeta("FAQ", "Frequently asked questions — 0PHASE.");
  return (
    <>
      <PageHero index="08" label="FAQ" lines={["ASKED", "OFTEN"]} intro="Answers marked [placeholder] will be replaced with confirmed 0PHASE information." />
      <section className="bg-[var(--off)] wrap grid gap-10 pb-24 md:grid-cols-12">
        <Accordion type="single" collapsible className="md:col-span-8" data-testid="faq-accordion">
          {faq.map((f, i) => (
            <AccordionItem key={f.q} value={`q${i}`} className="border-black/15">
              <AccordionTrigger className="py-6 text-left display-mid text-xl md:text-2xl hover:no-underline hover:text-[var(--cobalt)]" data-testid={`faq-question-${i}`}><span className="flex gap-4"><span className="font-mono text-xs text-[var(--cobalt)] pt-1.5">{String(i + 1).padStart(2, "0")}</span>{f.q}</span></AccordionTrigger>
              <AccordionContent className="pl-9 text-base text-black/70">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <aside className="md:col-span-3 md:col-start-10 space-y-3">
          <p className="label text-black/55">Still need help?</p>
          <Link to="/contact" className="btn-solid w-full" data-testid="faq-contact-link">Contact us</Link>
          <Link to="/track-order" className="btn-ghost w-full" data-testid="faq-track-link">Track order</Link>
        </aside>
      </section>
    </>
  );
}

export function SizeGuidePage() {
  usePageMeta("Size guide", "0PHASE size and fit guide.");
  return (
    <>
      <PageHero index="07" label="Size guide" lines={["SIZE", "& FIT"]} intro="Measurements are taken flat. Values will be added once 0PHASE confirms each block." />
      <section className="bg-[var(--off)] wrap pb-24"><SizeGuideContent /></section>
    </>
  );
}

export function Account() {
  usePageMeta("Account");
  return (
    <>
      <PageHero index="00" label="Account" lines={["YOUR", "ACCOUNT"]} intro="Customer accounts are handled by Shopify and aren’t connected in this prototype." />
      <section className="bg-[var(--off)] wrap flex flex-wrap gap-3 pb-24" data-testid="account-page">
        <Link to="/wishlist" className="btn-solid" data-testid="account-wishlist-link">Wishlist</Link>
        <Link to="/track-order" className="btn-ghost" data-testid="account-track-link">Track an order</Link>
        <Link to="/returns" className="btn-ghost" data-testid="account-returns-link">Returns</Link>
      </section>
    </>
  );
}

export function NotFound() {
  usePageMeta("Not found");
  return (
    <PageHero index="404" label="Lost signal" lines={["ZERO", "FOUND"]} intro="This page doesn’t exist.">
      <Link to="/" className="btn-solid" data-testid="notfound-home-link">Back to home</Link>
    </PageHero>
  );
}
