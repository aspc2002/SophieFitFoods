/**
 * SITE SETTINGS
 * The details most likely to change live here. Anything set to "" is treated as
 * "not supplied yet": the site shows honest wording or hides the link until it is filled in.
 */
export const site = {
  name: "Sophie FitFoods",
  description:
    "A fresher, more balanced way to eat well after 40. Understand carbohydrates, vegetables, healthy fats and protein, and enjoy your food.",
  tagline: "Stop obsessing over calories. Start understanding your plate.",
  /** Public web address without a trailing slash. Set NEXT_PUBLIC_SITE_URL when hosting. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  plannerLaunch: "early 2027",

  /** Paste full profile links, for example "https://www.tiktok.com/@yourname". */
  social: [
    { name: "TikTok", url: "" },
    { name: "Instagram", url: "" },
    { name: "Facebook", url: "" },
    { name: "YouTube", url: "" },
  ],

  /**
   * Required by law (GDPR, and Spain's LSSI if the business is based there).
   * Fill these in before promoting the site or collecting any emails.
   */
  legal: {
    ownerName: "",
    taxId: "",
    postalAddress: "",
    contactEmail: "",
    policiesUpdated: "29 December 2026",
  },
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About Sophie", href: "/about" },
  { label: "The Four Colours", href: "/four-colours" },
  { label: "Recipes", href: "/recipes" },
  { label: "Contact", href: "/contact" },
];

export const plannerLink = { label: "Diet Planner", href: "/#diet-planner" };

/**
 * The exact sentence people agree to when they join the list. It is stored with each signup.
 * If you change the wording, change the version too, so you can prove who agreed to what.
 */
export const consent = {
  version: "2026-12-v1",
  text: "Yes, please email me news about Sophie’s Diet Planner, plus recipes and healthy eating ideas from Sophie FitFoods. I can unsubscribe at any time.",
};
