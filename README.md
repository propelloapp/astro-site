# Propello Astro site starter

An Astro site for Cloudflare Workers with Tailwind CSS, MDX, RSS support, and sitemap generation. The starter includes a landing page, a 404 page, and shared site metadata.

## Run locally

Use Node.js 22.23.5 or newer and pnpm 12.26.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by the dev server. Local development requires no Cloudflare account or credentials.

## Customize the site

- Edit `src/data/brand.ts` and `src/data/site.ts` for brand copy and metadata.
- Add or edit pages in `src/pages/` and theme styles in `src/styles/global.css`.
- Set `SITE_URL` to the site's canonical origin when building for a public domain.
- Use `cloudflare.config.ts` for local Worker configuration and `propello.json` for Propello integrations and release steps.

## Verify changes

```sh
pnpm typecheck
pnpm test
pnpm build
```

`pnpm typecheck` generates Worker and Astro types before running TypeScript 7.1. The experimental `@astrojs/ts-content-mapper` checks `.astro` files alongside TypeScript files. The `--runExternalCode` flag allows the compiler to load the mapper declared in `tsconfig.json`.

## License

This starter is available under the [MIT License](LICENSE).
