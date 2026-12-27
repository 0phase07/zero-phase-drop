import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, ShoppingBag, User, Menu } from "lucide-react";
import { nav } from "@/data/site";
import { useShop } from "@/store/ShopContext";
import { Wordmark } from "@/graphics/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";

const IconBtn = ({ label, onClick, to, children, testId, badge }) => {
  const cls = "relative grid h-11 w-11 place-items-center transition-[transform,color] duration-200 hover:text-[var(--cobalt)] active:scale-90";
  const inner = (
    <>
      {children}
      {badge > 0 && <span className="absolute right-0.5 top-0.5 grid h-[18px] min-w-[18px] place-items-center bg-[var(--cobalt)] px-1 font-mono text-[10px] text-white" data-testid={`${testId}-count`}>{badge}</span>}
    </>
  );
  return to ? <Link to={to} aria-label={label} className={cls} data-testid={testId}>{inner}</Link> : <button type="button" onClick={onClick} aria-label={label} className={cls} data-testid={testId}>{inner}</button>;
};

export function Header() {
  const { count, setCartOpen, setSearchOpen } = useShop();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setMenu(false); }, [pathname]);

  const isActive = (n) => n.match.some((m) => (m === "/" ? pathname === "/" : pathname === m || pathname.startsWith(m + "/")));
  return (
    <>
      <header data-testid="site-header" className={`fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#08080a] text-white transition-[height,box-shadow] duration-500 ${scrolled ? "shadow-[0_10px_30px_rgba(0,0,0,.25)]" : ""}`}>
        <div className={`wrap grid grid-cols-[1fr_auto] lg:grid-cols-[1fr_auto_1fr] items-center gap-4 transition-[height] duration-500 ${scrolled ? "h-14 md:h-16" : "h-16 md:h-[72px]"}`}>
          <Link to="/" aria-label="0PHASE home" data-testid="header-logo-link" className="shrink-0 justify-self-start transition-opacity duration-300 hover:opacity-80">
            <Wordmark className="h-6 md:h-7" />
          </Link>
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
            {nav.map((n) => {
              const on = isActive(n);
              return (
              <Link key={n.to} to={n.to} aria-current={on ? "page" : undefined} data-testid={`nav-${n.label.toLowerCase().replace(/\s/g, "-")}-link`} className={`relative px-4 py-2 label-sm font-medium transition-colors duration-300 ${on ? "text-white" : "text-white/70 hover:text-white"}`}>
                    <span className="relative z-10">{n.label}</span>
                    {on && <motion.span layoutId="nav-active" className="absolute inset-x-4 -bottom-0.5 h-[2px] bg-[var(--cobalt)]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              </Link>
              );
            })}
          </nav>
          <div className="flex items-center justify-self-end">
            <IconBtn label="Search" onClick={() => setSearchOpen(true)} testId="header-search-button"><Search size={19} strokeWidth={1.6} /></IconBtn>
            <span className="hidden sm:contents">
              <IconBtn label="Account" to="/account" testId="header-account-link"><User size={19} strokeWidth={1.6} /></IconBtn>
            </span>
            <IconBtn label="Open bag" onClick={() => setCartOpen(true)} testId="header-cart-button" badge={count}><ShoppingBag size={19} strokeWidth={1.6} /></IconBtn>
            <span className="lg:hidden"><IconBtn label="Open menu" onClick={() => setMenu(true)} testId="header-menu-button"><Menu size={22} strokeWidth={1.6} /></IconBtn></span>
          </div>
        </div>
      </header>
      <MobileMenu open={menu} onClose={() => setMenu(false)} />
    </>
  );
}
