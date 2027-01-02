import type { APIRoute } from "astro";
import { brand } from "../data/brand.ts";

export const GET: APIRoute = ({ site }) => {
  const lines = [
    `# ${brand.name}`,
    "",
    `> ${brand.offer}`,
    "",
    ...(site ? [`Site: ${site.href}`] : []),
    `Contact: ${brand.email}`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
};
