import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X, Send, Package, Ruler, RotateCcw, Truck } from "lucide-react";

// SUPPORT ASSISTANT — integration-ready. Replies below are fixed shortcuts, not AI.
// To connect an AI/helpdesk provider, replace `reply()` with a call to your backend (never expose keys in the browser).
const SHORTCUTS = [
  { k: "track", label: "Where is my order?", icon: Package, to: "/track-order", text: "Track any order with your order number and email." },
  { k: "size", label: "Help with sizing", icon: Ruler, to: "/size-guide", text: "Our size guide shows garment measurements and how to measure a piece you own." },
  { k: "returns", label: "Returns & exchanges", icon: RotateCcw, to: "/returns", text: "You can start a return or exchange online." },
  { k: "shipping", label: "Shipping info", icon: Truck, to: "/shipping", text: "Shipping destinations, timing and rates are on the shipping page." },
];
const RULES = [[/track|order|where|status|deliver/i, "track"], [/siz|fit|measure/i, "size"], [/return|exchange|refund/i, "returns"], [/ship|delivery time|courier/i, "shipping"]];

const reply = (text) => {
  const hit = RULES.find(([re]) => re.test(text));
  const s = hit && SHORTCUTS.find((x) => x.k === hit[1]);
  return s ? { from: "bot", text: s.text, link: { to: s.to, label: s.label } } : { from: "bot", text: "Live AI chat isn’t connected yet, so I can only point you to the right page. For anything else, our team can help.", link: { to: "/contact", label: "Contact support" } };
};

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([]);
  const [q, setQ] = useState("");
  const end = useRef(null);
  const { pathname } = useLocation();
  const [pastHero, setPastHero] = useState(false);
  useEffect(() => {
    const on = () => setPastHero(window.scrollY > window.innerHeight * 0.6);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [msgs]);
  useEffect(() => { setOpen(false); }, [pathname]);
  if (pathname === "/launch" || pathname.startsWith("/checkout")) return null;
  if (pathname === "/" && !pastHero && !open) return null;
  const ask = (text) => { if (!text.trim()) return; setMsgs((m) => [...m, { from: "me", text }, reply(text)]); setQ(""); };

  return (
    <div className="fixed bottom-4 right-4 z-40">
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 20, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20 }} transition={{ duration: 0.3 }} className="absolute bottom-16 right-0 flex h-[min(560px,75vh)] w-[min(380px,calc(100vw-2rem))] flex-col bg-[var(--ink)] text-white shadow-2xl" role="dialog" aria-label="Support assistant" data-testid="chatbot-panel">
            <div className="flex items-start justify-between border-b border-white/10 p-5">
              <div><p className="display text-3xl">Support</p><p className="label mt-1 text-white/55">Quick help · AI chat not connected</p></div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close support" className="grid h-9 w-9 place-items-center hover:text-[var(--cobalt)]" data-testid="chatbot-close-button"><X size={18} /></button>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto p-5" data-lenis-prevent>
              {msgs.length === 0 && (
                <>
                  <p className="text-sm text-white/80" data-testid="chatbot-welcome">Hi — how can we help? Pick a topic or type a question.</p>
                  <div className="grid gap-2">{SHORTCUTS.map(({ k, label, icon: I }) => <button key={k} type="button" onClick={() => ask(label)} className="flex items-center gap-3 border border-white/15 px-3 py-3 text-left text-sm transition-colors hover:border-[var(--cobalt)] hover:bg-white/5" data-testid={`chatbot-suggestion-${k}`}><I size={16} className="text-[var(--cobalt)]" />{label}</button>)}</div>
                </>
              )}
              {msgs.map((m, i) => (
                <div key={i} className={`max-w-[85%] text-sm ${m.from === "me" ? "ml-auto bg-[var(--cobalt)] px-3 py-2" : "border border-white/15 px-3 py-2"}`} data-testid={`chatbot-message-${i}`}>
                  {m.text}
                  {m.link && <Link to={m.link.to} className="mt-2 block label text-[var(--cobalt)] link-u" data-testid={`chatbot-link-${i}`}>{m.link.label} →</Link>}
                </div>
              ))}
              <div ref={end} />
            </div>
            <form onSubmit={(e) => { e.preventDefault(); ask(q); }} className="flex border-t border-white/10">
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Type your question" aria-label="Message" className="h-14 flex-1 bg-transparent px-5 text-sm outline-none placeholder:text-white/40" data-testid="chatbot-input" />
              <button type="submit" aria-label="Send" className="grid h-14 w-14 place-items-center bg-[var(--cobalt)] hover:bg-white hover:text-[var(--ink)]" data-testid="chatbot-send-button"><Send size={16} /></button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close support" : "Open support"} aria-expanded={open} className="grid h-14 w-14 place-items-center rounded-full bg-[var(--ink)] text-white shadow-xl ring-1 ring-white/20 transition-[transform,background-color] hover:scale-105 hover:bg-[var(--cobalt)] active:scale-95" data-testid="chatbot-toggle-button">
        {open ? <X size={20} /> : <MessageCircle size={20} />}
      </button>
    </div>
  );
}
