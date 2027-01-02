# astro-site

Static Astro site on Cloudflare Workers with Tailwind CSS, `@astrojs/mdx`, `@astrojs/rss`, and `@astrojs/sitemap`. No database or rate limits are enabled by default.

## Scripts

- `pnpm dev` — run locally with `cf dev`
- `pnpm typecheck` — regenerate Worker `Env` types (`cf workers types`, `scripts/env-types.ts`), sync Astro types, and check TypeScript and `.astro` files with native `tsc` and `@astrojs/ts-content-mapper`
- `pnpm test` — run unit tests (`node --test test/*.test.ts`)
- `pnpm build` — build for Cloudflare with `cf build`

Run `pnpm typecheck` after editing `propello.json` or `cloudflare.config.ts` to refresh `Env` types. Keys in `env.optional` can be `undefined`.

## Layout

- `src/data/brand.ts` — site brief (`name`, `offer`, `audience`, `voice`); starter values are wrapped in `placeholder("…")`.
- `src/data/site.ts` — site metadata and social links.
- `src/styles/global.css` — Tailwind theme tokens (colors, typography, radius).
- `src/layouts/Layout.astro` — shared page layout and meta tags.
- `src/pages/` — routes, including `index.astro`, `404.astro`, `robots.txt.ts`, and `site.webmanifest.ts`.
- `cloudflare.config.ts` — local Worker bindings for `cf dev` and `cf build`. Automatically binds every key in `propello.json` `env.required` and `env.optional` from `.dev.vars` (keep `.dev.vars` out of Git).
- `propello.json` — declared integrations, env vars, and release steps.

## Conventions

- Fill in `src/data/brand.ts` with the owner before writing copy: any value still wrapped in `placeholder("…")` is starter text. Write for `audience`, in `voice`.
- Change the tokens in `src/styles/global.css` before restyling pages. Keep `theme-color` (`src/layouts/Layout.astro`) and `src/pages/site.webmanifest.ts` in step with them.
- Every page passes its own `title` and `description` to `Layout.astro`, which writes the meta tags.
- Put a blog, portfolio, or other repeating content in a content collection: entries in `src/content/<name>/`, schema in `src/content.config.ts`. MDX and RSS are installed.
- The sitemap, `robots.txt`, and home-page Organization JSON-LD are built in. Add page-specific JSON-LD in the layout's `head` slot.
- Set `SITE_URL` when building for an indexable domain. Builds without it, including previews, are intentionally `noindex`.
- If adding local D1 later, declare `DB: bindings.d1({ name: "site", id: "00000000-0000-4000-8000-000000000001" })` in `cloudflare.config.ts`, put SQL in `migrations/`, add `"db:migrate:local": "cf d1 migrations apply 00000000-0000-4000-8000-000000000001 --dir migrations --local </dev/null"`, and run it before `cf dev`.
