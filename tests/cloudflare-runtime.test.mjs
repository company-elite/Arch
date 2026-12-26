import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const nextConfig = await readFile(new URL("../next.config.ts", import.meta.url), "utf8");

test("Cloudflare runtime does not enable unsupported Cache Components scheduling", () => {
  assert.doesNotMatch(nextConfig, /^\s*cacheComponents\s*:\s*true\s*,?\s*$/m);
  assert.doesNotMatch(nextConfig, /^\s*partialPrefetching\s*:\s*true\s*,?\s*$/m);
});
