import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, ShoppingBag, Heart, User, Menu } from "lucide-react";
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
  const { count, wishlist, setCartOpen, setSearchOpen, heroTone } = useShop();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const home = pathname === "/";

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setMenu(false); }, [pathname]);

  const solid = scrolled || !home;
  const light = home && !scrolled && heroTone === "light";
  return (
    <>
      <header data-testid="site-header" className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,border-color] duration-500 border-b ${solid ? "bg-[#08080a]/90 backdrop-blur-md text-white border-white/10" : "bg-transparent border-transparent"} ${light ? "text-[var(--ink)]" : "text-white"}`}>
        <div className="wrap flex h-16 md:h-[76px] items-center justify-between gap-4">
          <Link to="/" aria-label="0PHASE home" data-testid="header-logo-link" className="shrink-0 transition-transform duration-300 hover:-rotate-2">
            <Wordmark plate className="h-9 md:h-10" />
          </Link>
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
            {nav.map((n) => {
              const base = "/" + n.to.split("/")[1];
              const isActive = pathname === n.to || pathname.startsWith(base + "/") || pathname === base;
              return (
              <Link key={n.to} to={n.to} aria-current={isActive ? "page" : undefined} data-testid={`nav-${n.label.toLowerCase()}-link`} className="relative px-4 py-2 label-sm font-medium">
                    <span className="relative z-10">{n.label}</span>
                    {isActive && <motion.span layoutId="nav-active" className="absolute inset-x-3 -bottom-0.5 h-[2px] bg-[var(--cobalt)]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              </Link>
              );
            })}
          </nav>
          <div className="flex items-center">
            <IconBtn label="Search" onClick={() => setSearchOpen(true)} testId="header-search-button"><Search size={19} strokeWidth={1.6} /></IconBtn>
            <span className="hidden sm:contents">
              <IconBtn label="Account" to="/account" testId="header-account-link"><User size={19} strokeWidth={1.6} /></IconBtn>
              <IconBtn label="Wishlist" to="/wishlist" testId="header-wishlist-link" badge={wishlist.length}><Heart size={19} strokeWidth={1.6} /></IconBtn>
            </span>
            <IconBtn label="Open cart" onClick={() => setCartOpen(true)} testId="header-cart-button" badge={count}><ShoppingBag size={19} strokeWidth={1.6} /></IconBtn>
            <span className="lg:hidden"><IconBtn label="Open menu" onClick={() => setMenu(true)} testId="header-menu-button"><Menu size={22} strokeWidth={1.6} /></IconBtn></span>
          </div>
        </div>
      </header>
      <MobileMenu open={menu} onClose={() => setMenu(false)} />
    </>
  );
}
