import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { footerNav, social, paymentMethods } from "@/data/site";
import { Wordmark } from "@/graphics/Logo";
import { FadeUp } from "@/motion/Reveal";

function Clock() {
  const [t, setT] = useState(() => new Date());
  useEffect(() => { const id = setInterval(() => setT(new Date()), 1000); return () => clearInterval(id); }, []);
  return <span data-testid="footer-clock">{t.toLocaleTimeString("en-GB")} LOCAL</span>;
}

export function Footer() {
  return (
    <footer data-testid="site-footer" className="relative overflow-hidden bg-[var(--ink)] text-white">
      <div className="wrap grid grid-cols-2 gap-10 border-b border-white/10 py-16 md:grid-cols-12 md:py-24">
        <div className="col-span-2 md:col-span-5">
          <p className="label text-[var(--cobalt)]">/ End of transmission</p>
          <p className="mt-6 display text-5xl md:text-7xl">Zero is<br /><span className="outline-white">the start.</span></p>
        </div>
        {footerNav.map((col) => (
          <div key={col.title} className="md:col-span-2">
            <p className="label text-white/50">{col.title}</p>
            <ul className="mt-5 space-y-3">
              {col.links.map(([l, to]) => (
                <li key={to}><Link to={to} className="link-u text-[15px] text-white/85 hover:text-white" data-testid={`footer-link-${to.replace(/\//g, "") || "home"}`}>{l}</Link></li>
              ))}
            </ul>
          </div>
        ))}
        <div className="md:col-span-1">
          <p className="label text-white/50">Social</p>
          <ul className="mt-5 space-y-3">
            {social.map((s) => <li key={s.label}><a href={s.url} target="_blank" rel="noreferrer" className="link-u text-[15px] text-white/85">{s.label}</a></li>)}
          </ul>
        </div>
      </div>
      <FadeUp className="wrap pt-10 md:pt-14" y={60}>
        <Wordmark className="w-full h-auto" />
      </FadeUp>
      <div className="wrap flex flex-col gap-3 py-8 label text-white/55 md:flex-row md:items-center md:justify-between">
        <span>© {new Date().getFullYear()} 0PHASE. All rights reserved.</span>
        <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[var(--cobalt)] blink" /> <Clock /></span>
        <span>{paymentMethods.join(" · ")}</span>
      </div>
    </footer>
  );
}
