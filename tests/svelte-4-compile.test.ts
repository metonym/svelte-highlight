// @reads src/*.svelte
import { expect, test } from "bun:test";
import { createRequire } from "node:module";
import { Glob } from "bun";

// Required, not imported: Svelte 4's types redeclare `*.svelte` for every test.
const { compile } = createRequire(import.meta.url)("svelte-4/compiler");

// HighlightTokens renders snippets, so it needs Svelte 5.
const SVELTE_5_ONLY = new Set(["HighlightTokens.svelte"]);

const components = [...new Glob("*.svelte").scanSync("src")].filter(
  (file) => !SVELTE_5_ONLY.has(file),
);

test.each(components.sort())("%s compiles with Svelte 4", async (file) => {
  const source = await Bun.file(`src/${file}`).text();
  for (const generate of ["dom", "ssr"] as const) {
    expect(() => compile(source, { filename: file, generate })).not.toThrow();
  }
});
