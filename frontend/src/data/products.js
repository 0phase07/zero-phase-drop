// PRODUCT DATA — placeholder catalogue. Shape mirrors Shopify Storefront API (handle, variants, availableForSale).
// price: null = not yet provided (renders "Price TBA"). images: [] = renders an SVG placeholder slot.
// Size availability below is DEMO STATE ONLY so the sold-out / low-stock UI can be reviewed. Replace with real inventory.
const S = (labels, soldOut = []) => labels.map((l) => ({ id: l, title: l, availableForSale: !soldOut.includes(l) }));
const CORE = ["XS", "S", "M", "L", "XL", "XXL"];

export const products = [
  { handle: "product-01", title: "Product Name 01", type: "Hoodie", category: "tops", silhouette: "hoodie", collections: ["zero-state", "core"], price: null, images: [], variants: S(CORE, ["XS"]), tone: "cobalt", isNew: true },
  { handle: "product-02", title: "Product Name 02", type: "Trousers", category: "bottoms", silhouette: "pants", collections: ["zero-state"], price: null, images: [], variants: S(CORE), tone: "ink", isNew: true },
  { handle: "product-03", title: "Product Name 03", type: "Jacket", category: "outerwear", silhouette: "jacket", collections: ["signal"], price: null, images: [], variants: S(CORE, ["S", "M"]), tone: "silver" },
  { handle: "product-04", title: "Product Name 04", type: "T-Shirt", category: "tops", silhouette: "tee", collections: ["core", "signal"], price: null, images: [], variants: S(CORE), tone: "paper", isNew: true },
  { handle: "product-05", title: "Product Name 05", type: "Cap", category: "accessories", silhouette: "cap", collections: ["core"], price: null, images: [], variants: S(["ONE SIZE"]), tone: "ink" },
  { handle: "product-06", title: "Product Name 06", type: "Crewneck", category: "tops", silhouette: "crew", collections: ["signal"], price: null, images: [], variants: S(CORE, CORE), tone: "cobalt" },
  { handle: "product-07", title: "Product Name 07", type: "Shorts", category: "bottoms", silhouette: "shorts", collections: ["zero-state"], price: null, images: [], variants: S(CORE, ["XXL"]), tone: "silver" },
  { handle: "product-08", title: "Product Name 08", type: "Bag", category: "accessories", silhouette: "bag", collections: ["core"], price: null, images: [], variants: S(["ONE SIZE"]), tone: "paper" },
];

// Placeholder product copy — every field is shown with a visible "[ ]" so nothing reads as a real claim.
export const productCopy = {
  description: "[Product description placeholder. Replace with the garment story, design intent and styling notes.]",
  materials: "[Material composition placeholder — e.g. fabric, weight, origin. To be provided.]",
  care: "[Care instructions placeholder — to be provided.]",
  fit: "[Fit note placeholder — e.g. how it fits relative to standard sizing.]",
};

export const categories = [
  { id: "outerwear", label: "Outerwear", silhouette: "jacket" },
  { id: "tops", label: "Tops", silhouette: "hoodie" },
  { id: "bottoms", label: "Bottoms", silhouette: "pants" },
  { id: "accessories", label: "Accessories", silhouette: "cap" },
];

export const getProduct = (handle) => products.find((p) => p.handle === handle);
export const isSoldOut = (p) => !p.variants.some((v) => v.availableForSale);
export const related = (p, n = 4) => products.filter((x) => x.handle !== p.handle && (x.category === p.category || x.collections.some((c) => p.collections.includes(c)))).slice(0, n);
