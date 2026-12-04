import { mkdirSync, writeFileSync } from "node:fs";
import propello from "../propello.json" with { type: "json" };

// Cloudflare infers Env from static config keys. Augment it with keys from the release contract.
const required: { name: string }[] = propello.env.required;
const optional: { name: string }[] = propello.env.optional;
const declarations = [
  "// Generated from propello.json by scripts/env-types.ts.",
  "declare namespace Cloudflare {",
  "  interface Env {",
  ...required.map(({ name }) => `    ${JSON.stringify(name)}: string;`),
  ...optional.map(({ name }) => `    ${JSON.stringify(name)}?: string;`),
  "  }",
  "}",
  "",
];

const typesDir = new URL("../.cloudflare/types/", import.meta.url);
mkdirSync(typesDir, { recursive: true });
writeFileSync(new URL("propello-env.d.ts", typesDir), declarations.join("\n"));
