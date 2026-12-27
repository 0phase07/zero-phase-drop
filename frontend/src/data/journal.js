// JOURNAL — placeholder articles. Maps to a Shopify blog ("journal") + article template.
// Titles are editorial themes only; every body paragraph is a placeholder to replace.
export const articles = [
  { slug: "the-first-drop", tag: "Collection announcement", date: "[Date TBA]", title: "The first drop", lines: ["THE FIRST", "DROP"], tone: "cobalt", image: "/media/campaign-model-01.webp", excerpt: "[Excerpt placeholder — what Drop 01 is and when it lands.]" },
  { slug: "zero-state-campaign-notes", tag: "Campaign story", date: "[Date TBA]", title: "Zero State: campaign notes", lines: ["ZERO STATE", "NOTES"], tone: "ink", image: "/media/campaign-model-02.webp", excerpt: "[Excerpt placeholder — behind the Zero State campaign.]" },
  { slug: "on-cobalt", tag: "Creative editorial", date: "[Date TBA]", title: "On cobalt", lines: ["ON", "COBALT"], tone: "silver", image: "/media/campaign-model-03.webp", excerpt: "[Excerpt placeholder — why one colour defines the brand.]" },
  { slug: "how-it-should-fit", tag: "Fashion", date: "[Date TBA]", title: "How it should fit", lines: ["HOW IT", "SHOULD FIT"], tone: "paper", image: null, excerpt: "[Excerpt placeholder — fit and silhouette notes.]" },
];

export const articleBody = [
  "[Article intro paragraph placeholder. Replace with the 0PHASE journal text.]",
  "[Second paragraph placeholder — context, people, process.]",
  "[Pull quote placeholder]",
  "[Closing paragraph placeholder — link to the drop or campaign.]",
];

export const getArticle = (slug) => articles.find((a) => a.slug === slug);
