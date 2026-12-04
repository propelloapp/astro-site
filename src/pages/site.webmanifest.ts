import type { APIRoute } from "astro";
import { brand } from "../data/brand.ts";

// The web app manifest: the name and icon a phone uses when someone adds the site to their home
// screen. Keep the colors in step with --bg in src/styles/global.css.
export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      name: brand.name,
      short_name: brand.name.length > 12 ? brand.name.split(/\s+/)[0] : brand.name,
      description: brand.offer,
      start_url: "/",
      display: "browser",
      background_color: "#f5f2ec",
      theme_color: "#f5f2ec",
      icons: [{ src: "/favicon.svg", type: "image/svg+xml", sizes: "any" }],
    }),
    { headers: { "content-type": "application/manifest+json" } },
  );
