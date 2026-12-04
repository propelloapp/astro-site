import assert from "node:assert/strict";
import { test } from "node:test";
import { placeholder } from "../src/lib/placeholder.ts";

test("placeholder returns the text unchanged", () => {
  assert.equal(placeholder("Your Business"), "Your Business");
});
