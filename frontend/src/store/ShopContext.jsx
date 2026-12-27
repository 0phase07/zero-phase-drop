import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProduct } from "@/data/products";

// Prototype cart/wishlist state (localStorage). In Shopify: Cart AJAX API (/cart/add.js, /cart/change.js) — see docs.
const ShopCtx = createContext(null);
const load = (k, d) => {
  try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; }
};

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() => load("0p_cart", []));
  const [wishlist, setWishlist] = useState(() => load("0p_wish", []));
  const [recent, setRecent] = useState(() => load("0p_recent", []));
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [heroTone, setHeroTone] = useState("dark");

  useEffect(() => { localStorage.setItem("0p_cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem("0p_wish", JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => { localStorage.setItem("0p_recent", JSON.stringify(recent)); }, [recent]);

  const addToCart = useCallback((handle, size, qty = 1, open = true) => {
    setCart((c) => {
      const i = c.findIndex((x) => x.handle === handle && x.size === size);
      if (i > -1) return c.map((x, j) => (j === i ? { ...x, qty: Math.min(10, x.qty + qty) } : x));
      return [...c, { handle, size, qty }];
    });
    if (open) setCartOpen(true);
  }, []);
  const setQty = useCallback((handle, size, qty) => {
    setCart((c) => (qty <= 0 ? c.filter((x) => !(x.handle === handle && x.size === size)) : c.map((x) => (x.handle === handle && x.size === size ? { ...x, qty: Math.min(10, qty) } : x))));
  }, []);
  const remove = useCallback((handle, size) => setCart((c) => c.filter((x) => !(x.handle === handle && x.size === size))), []);
  const toggleWish = useCallback((handle) => setWishlist((w) => (w.includes(handle) ? w.filter((h) => h !== handle) : [handle, ...w])), []);
  const pushRecent = useCallback((handle) => setRecent((r) => [handle, ...r.filter((h) => h !== handle)].slice(0, 8)), []);

  const lines = useMemo(() => cart.map((l) => ({ ...l, product: getProduct(l.handle) })).filter((l) => l.product), [cart]);
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const pricesKnown = lines.every((l) => l.product.price != null);
  const subtotal = pricesKnown ? lines.reduce((n, l) => n + l.qty * l.product.price, 0) : null;

  const value = { lines, count, subtotal, pricesKnown, addToCart, setQty, remove, wishlist, toggleWish, recent, pushRecent, cartOpen, setCartOpen, searchOpen, setSearchOpen, heroTone, setHeroTone };
  return <ShopCtx.Provider value={value}>{children}</ShopCtx.Provider>;
}

export const useShop = () => useContext(ShopCtx);
