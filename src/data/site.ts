// The site's copy. Pages read from here, so the words live in one place.
// The site starts as a coming-soon page: its words are ready to publish as they are, and get
// replaced when the real site is built (see AGENTS.md).

export type Link = { href: string; label: string };

/** The home page while the site is being built. */
export const comingSoon = {
  eyebrow: "Coming soon",
  /** Under the name. Also the page's description in search results and link previews. */
  lede: "Something new is on the way. Reach out if you'd like to hear from us when we launch.",
  cta: "Get in touch",
};

/**
 * The owner's profiles elsewhere (Instagram, LinkedIn, Google Maps, …), full URLs. The footer links
 * them, and the home page's Organization JSON-LD lists them (sameAs), which helps search engines
 * and AI assistants connect them to the site. Leave it empty if there are none.
 */
export const social: Link[] = [
  // { href: "https://www.instagram.com/sunrisebakery", label: "Instagram" },
];
