export const CURRENCY = "EUR"; // placeholder currency — Shopify will supply the store currency
export const formatPrice = (amount) =>
  amount == null ? "Price TBA" : new Intl.NumberFormat("en", { style: "currency", currency: CURRENCY }).format(amount);
export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || "").trim());
export const pad2 = (n) => String(n).padStart(2, "0");
// Largest vw font size (<= max) at which the longest line still fits `room` vw.
export const fitVw = (lines, max, room = 88) => Math.min(max, room / (Math.max(...lines.map((l) => l.length)) * 0.8));
