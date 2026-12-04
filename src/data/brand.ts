import { placeholder } from "../lib/placeholder.ts";

export interface Brand {
  /** The business, person or project. */
  name: string;
  /** What's on offer, in a sentence or two. Used as the site's description. */
  offer: string;
  /** Who the site is for. */
  audience: string;
  /** How the copy should sound. */
  voice: string;
  /** A site the owner already has, if any (kept for importing it later). */
  existingUrl?: string;
  /** Shown in the footer and on the contact page. */
  email: string;
}

/**
 * Who the site is for and how it should sound. Propello wrote this from the brief when the site was
 * created; it lives in this repo, not in Propello. Pages, the footer, llms.txt and the social images
 * read it. Write the site's copy for `audience`, in `voice`.
 */
export const brand: Brand = {
  name: placeholder("Your Business"),
  offer: placeholder("Say what you offer and why it's worth having, in a sentence or two."),
  audience: placeholder("The people you want to reach."),
  voice: placeholder("Warm, clear and confident."),
  existingUrl: undefined,
  email: placeholder("hello@example.com"),
};
