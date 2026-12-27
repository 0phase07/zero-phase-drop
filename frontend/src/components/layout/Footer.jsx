import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { footerNav, social, paymentMethods, policyLinks } from "@/data/site";
import { Wordmark } from "@/graphics/Logo";
import { FadeUp } from "@/motion/Reveal";
import { NewsletterForm } from "@/sections/home/Newsletter";

function Clock() {
  const [t, setT] = useState(() => new Date());
  useEffect(() => { const id = setInterval(() => setT(new Date()), 1000); return () => clearInterval(id); }, []);
  return <span data-testid="footer-clock">{t.toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata" })} IST</span>;
}

const Col = ({ title, children }) => (
  <div>
    <p className="label text-white/50">{title}</p>
    <ul className="mt-5 space-y-3">{children}</ul>
  </div>
);

export function Footer() {
  return (
    <footer data-testid="site-footer" className="relative overflow-hidden bg-[var(--ink)] text-white">
      <div className="wrap grid gap-12 border-b border-white/10 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-5">
          <p className="label text-[var(--cobalt)]">/ Stay in the phase</p>
          <p className="mt-6 display text-5xl md:text-6xl">Zero is<br /><span className="outline-white">the start.</span></p>
          <p className="mt-6 max-w-sm text-sm text-white/70">Drop alerts, campaign releases and early access. No noise.</p>
          <div className="mt-6 max-w-md"><NewsletterForm source="footer" compact /></div>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 md:col-span-7">
          {footerNav.map((col) => (
            <Col key={col.title} title={col.title}>
              {col.links.map(([l, to]) => <li key={to}><Link to={to} className="link-u text-[15px] text-white/85 hover:text-white" data-testid={`footer-link-${l.toLowerCase().replace(/\s/g, "-")}`}>{l}</Link></li>)}
            </Col>
          ))}
          <Col title="Follow">
            {social.map((s) => <li key={s.label}><a href={s.url} target="_blank" rel="noreferrer" className="link-u text-[15px] text-white/85" data-testid={`footer-social-${s.label.toLowerCase()}`}>{s.label}</a></li>)}
          </Col>
        </div>
      </div>
      <FadeUp className="wrap pt-10 md:pt-14" y={60}>
        <Wordmark className="w-full h-auto" />
      </FadeUp>
      <div className="wrap flex flex-col gap-4 py-8 label text-white/55 lg:flex-row lg:items-center lg:justify-between">
        <span>© {new Date().getFullYear()} 0PHASE. All rights reserved.</span>
        <span className="flex flex-wrap gap-x-5 gap-y-2">{policyLinks.map(([l, to]) => <Link key={to} to={to} className="link-u hover:text-white">{l}</Link>)}</span>
        <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[var(--cobalt)] blink" /> <Clock /></span>
        <span>{paymentMethods.join(" · ")}</span>
      </div>
    </footer>
  );
}
