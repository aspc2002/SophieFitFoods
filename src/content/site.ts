/**
 * SITE SETTINGS
 * The details most likely to change live here. Anything set to "" is treated as
 * "not supplied yet": the site shows honest wording or hides the link until it is filled in.
 */
export const site = {
  name: "Sophie FitFoods",
  /** Other spellings people type into search engines. */
  alternateNames: ["Sophie Fit Foods", "SophieFitFoods"],
  description:
    "Sophie Fit Foods: eating well after 40. Carbs are not the enemy. Learn how much to have and build a balanced plate.",
  tagline: "Stop obsessing over calories. Start understanding your plate.",
  /** Public web address without a trailing slash. Set NEXT_PUBLIC_SITE_URL when hosting. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "")
    // GitHub reports http:// until "Enforce HTTPS" is on. Search engines should always get the secure address.
    .replace(/^http:\/\/(?!localhost)/, "https://"),
  plannerLaunch: "early 2027",

  /** The @name used on every network below. */
  socialHandle: "@sophiefitfoods",

  /** Paste full profile links, for example "https://www.tiktok.com/@yourname". */
  social: [
    { name: "TikTok", url: "https://www.tiktok.com/@sophiefitfoods" },
    { name: "Instagram", url: "https://www.instagram.com/sophiefitfoods/" },
    { name: "Facebook", url: "" },
    { name: "YouTube", url: "" },
  ],

  /**
   * The name, tax ID and address are blank on purpose: Sophie isn't a registered business yet,
   * and the site says so. Fill them in before selling anything.
   */
  legal: {
    ownerName: "",
    taxId: "",
    postalAddress: "",
    contactEmail: "sophiefitfoods@outlook.com",
    policiesUpdated: "1 January 2027",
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

/** The pop-up that invites visitors to join the waitlist. */
export const waitlistPopup = {
  title: "It’s not about cutting carbs. It’s about how much.",
  text: "In her new Diet Planner, Sophie counts the carbs for you, so you can simply enjoy your food. It launches in early 2027.",
  delaySeconds: 4,
  /** Pages where it never appears. */
  notOn: ["/contact", "/privacy", "/cookies", "/legal", "/photo-credits"],
};

/**
 * GOOGLE SHEET WAITLIST
 * The web app link from Google Apps Script, ending in /exec (see README). While it is "", the
 * waitlist uses the website's own server, or says it isn't open yet if there isn't one.
 * This link is public by design. It can add a sign-up but can't read the sheet.
 */
export const waitlistSheetUrl = process.env.NEXT_PUBLIC_WAITLIST_SHEET_URL ??
  "https://script.google.com/macros/s/AKfycbyTqlE4mIMzCyPkRk1aiRLC5LLlnWId_kG6qwFl15o-AJQX9zXRLjSVL5ptVJxFN8y1/exec";

/**
 * CONTACT FORM
 * The web app link for google-sheet/Contact.gs, which emails messages to Sophie. Public by design.
 * While it is "", the form uses the website's own server, or asks people to email if there isn't one.
 */
export const contactFormUrl = process.env.NEXT_PUBLIC_CONTACT_FORM_URL ?? "";

/**
 * The exact sentence people agree to when they join the list. It is stored with each signup.
 * If you change the wording, change the version too, so you can prove who agreed to what,
 * and copy both into google-sheet/Code.gs and the script in the Google Sheet.
 */
export const consent = {
  version: "2026-12-v1",
  text: "Yes, please email me news about Sophie’s Diet Planner, plus recipes and healthy eating ideas from Sophie FitFoods. I can unsubscribe at any time.",
};
