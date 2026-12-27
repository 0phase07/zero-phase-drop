// COLLECTION DATA — maps to Shopify collections (handle = collection handle).
export const collections = [
  { handle: "zero-state", title: "Zero State", code: "DROP 01", lines: ["ZERO", "STATE"], blurb: "[Collection introduction placeholder — replace with the Drop 01 story.]", bg: "#3170F5", fg: "#FFFFFF" },
  { handle: "signal", title: "Signal", code: "DROP 02", lines: ["COBALT", "SIGNAL"], blurb: "[Collection introduction placeholder — replace with the Signal story.]", bg: "#0A0A0D", fg: "#FFFFFF" },
  { handle: "core", title: "Core", code: "PERMANENT", lines: ["THE", "CORE"], blurb: "[Collection introduction placeholder — replace with the Core line story.]", bg: "#C9CCD3", fg: "#08080A" },
];
export const getCollection = (h) => collections.find((c) => c.handle === h);
