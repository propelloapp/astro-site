/**
 * Marks copy that came with the template and hasn't been written for this site yet. It returns the
 * text unchanged, so the site works as is; Propello's placeholder check finds every
 * `placeholder(` left in src/ (and `placeholder: true` in Markdown frontmatter) and warns before
 * the site is published. Replace the whole call with the real text: `name: "Sunrise Bakery"`.
 */
export const placeholder = (text: string): string => text;
