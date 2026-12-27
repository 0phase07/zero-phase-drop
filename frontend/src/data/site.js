// SITE CONTENT — navigation, policies, FAQ, size guide. All policy text is a placeholder until 0PHASE provides final copy.
export const nav = [
  { label: "Home", to: "/", match: ["/"] },
  { label: "The Brand", to: "/brand", match: ["/brand", "/about", "/manifesto"] },
  { label: "The Drop", to: "/drop", match: ["/drop", "/shop", "/collections", "/products"] },
  { label: "Campaigns", to: "/campaigns", match: ["/campaigns"] },
  { label: "Journal", to: "/journal", match: ["/journal"] },
];

export const footerNav = [
  { title: "Explore", links: [["Home", "/"], ["The Brand", "/brand"], ["The Drop", "/drop"], ["Campaigns", "/campaigns"], ["Journal", "/journal"]] },
  { title: "Customer care", links: [["Contact", "/contact"], ["FAQ", "/faq"], ["Size guide", "/size-guide"], ["Shipping", "/shipping"], ["Returns", "/returns"]] },
  { title: "Account", links: [["Login", "/account/login"], ["Sign up", "/account/register"], ["My orders", "/account?tab=orders"], ["Track order", "/track-order"]] },
];

export const policyLinks = [["Shipping", "/shipping"], ["Returns & refunds", "/returns"], ["Exchanges", "/policies/exchange"], ["Cancellations", "/policies/cancellation"], ["Privacy", "/privacy"], ["Terms", "/terms"]];

// Replace "#" handles with real profile URLs.
export const social = [
  { label: "Instagram", handle: "[@0phase]", url: "https://www.instagram.com/" },
  { label: "TikTok", handle: "[@0phase]", url: "https://www.tiktok.com/" },
];

export const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

// Garment measurements in cm. null = to be provided.
export const sizeGuide = {
  columns: [
    { key: "chest", label: "A — Chest width" },
    { key: "length", label: "B — Body length" },
    { key: "shoulder", label: "C — Shoulder" },
    { key: "sleeve", label: "D — Sleeve" },
  ],
  rows: sizes.map((s) => ({ size: s, chest: null, length: null, shoulder: null, sleeve: null })),
  fits: [
    { name: "Oversized", text: "[Describe how 0PHASE oversized pieces fit — placeholder.]" },
    { name: "Relaxed", text: "[Describe the relaxed block — placeholder.]" },
    { name: "Regular", text: "[Describe the regular block — placeholder.]" },
  ],
  howTo: [
    "Lay a garment that fits you well flat on a table and smooth it out.",
    "A — Measure straight across the chest, 2 cm below the armholes.",
    "B — Measure from the highest point of the shoulder to the hem.",
    "C — Measure seam to seam across the back of the shoulders.",
    "D — Measure from the shoulder seam to the cuff.",
    "Compare your numbers with the table and choose the closest size.",
  ],
};

export const policies = {
  shipping: {
    title: "Shipping",
    lines: ["SHIP", "PING"],
    sections: [
      { h: "Destinations", p: "[Shipping destinations placeholder — list the regions 0PHASE ships to.]" },
      { h: "Processing time", p: "[Order processing time placeholder.]" },
      { h: "Rates", p: "[Shipping rates placeholder — rates will be calculated by Shopify at checkout.]" },
      { h: "Duties & taxes", p: "[Duties and taxes placeholder.]" },
    ],
  },
  returns: {
    title: "Returns & exchanges",
    lines: ["RETURN", "EXCHANGE"],
    sections: [
      { h: "Return window", p: "[Return window placeholder — number of days to be confirmed.]" },
      { h: "Condition", p: "[Item condition requirements placeholder.]" },
      { h: "Exchanges", p: "[Exchange process placeholder.]" },
      { h: "Refunds", p: "[Refund method and timing placeholder.]" },
    ],
  },
  exchange: {
    title: "Exchange policy",
    lines: ["EXCH", "ANGE"],
    sections: [
      { h: "Eligibility", p: "[Which items can be exchanged — placeholder.]" },
      { h: "Exchange window", p: "[Number of days — placeholder.]" },
      { h: "How it works", p: "Start a request on the Returns & exchanges page. [Process details placeholder.]" },
      { h: "Costs", p: "[Who covers exchange shipping — placeholder.]" },
    ],
  },
  cancellation: {
    title: "Cancellation policy",
    lines: ["CANCEL", "LATION"],
    sections: [
      { h: "Cancellation window", p: "[When an order can still be cancelled — placeholder.]" },
      { h: "How to cancel", p: "[Contact method placeholder.]" },
      { h: "Refund of cancelled orders", p: "[Refund timing placeholder.]" },
    ],
  },
  privacy: {
    title: "Privacy policy",
    lines: ["PRIV", "ACY"],
    sections: [
      { h: "Placeholder", p: "[Privacy policy placeholder. Shopify can generate a policy template under Settings → Policies; paste the final version here.]" },
      { h: "Data we collect", p: "[Describe data collected via forms, newsletter and checkout.]" },
      { h: "Contact", p: "[Privacy contact email placeholder.]" },
    ],
  },
  terms: {
    title: "Terms & conditions",
    lines: ["TERMS", "OF USE"],
    sections: [
      { h: "Placeholder", p: "[Terms and conditions placeholder — to be provided by 0PHASE.]" },
      { h: "Orders", p: "[Order acceptance and pricing terms placeholder.]" },
      { h: "Liability", p: "[Liability terms placeholder.]" },
    ],
  },
};

export const faq = [
  { q: "When does the next drop release?", a: "[Answer placeholder — drop dates will be announced via the newsletter.]" },
  { q: "How do your pieces fit?", a: "[Answer placeholder — see the size guide for garment measurements once provided.]" },
  { q: "Where do you ship?", a: "[Answer placeholder — see the shipping page.]" },
  { q: "How do I return or exchange an item?", a: "Use the returns & exchanges form. Policy details: [placeholder]." },
  { q: "Which payment methods do you accept?", a: "[Answer placeholder — payment methods will be those enabled in Shopify Payments.]" },
  { q: "Can I change my order after placing it?", a: "[Answer placeholder.]" },
  { q: "Is virtual try-on available?", a: "The try-on interface is built, but no try-on provider is connected yet." },
];

export const paymentMethods = ["[Payment method 1]", "[Payment method 2]", "[Payment method 3]"];
