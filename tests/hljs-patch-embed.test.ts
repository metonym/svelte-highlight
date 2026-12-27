/**
 * Custom grammars that embed TypeScript (astro, svelte, ...) import stock
 * `highlight.js/lib/languages/typescript` as a side effect of their own
 * `register()`. Conversion registers patched built-ins last so that does
 * not win. At runtime the embed is an IR `dependencies` entry pointing at
 * `src/languages/typescript.js` (the patched grammar).
 *
 * These tests fail if that dependency is stock TypeScript: `keyof` and
 * `accessor` would stay unstyled. They also fail if load order of the
 * host grammar vs the typescript module restored an unpatched program.
 */
import { createRegistry, registerAll } from "../src/engine.js";
import astro from "../src/languages/astro";
import svelte from "../src/languages/svelte";
import typescript from "../src/languages/typescript";

const ASTRO_SNIPPET = `---
type Keys = keyof T;
class Counter {
  accessor count = 0;
}
---
<p>ok</p>`;

const SVELTE_SNIPPET = `<script lang="ts">
type Keys = keyof T;
class Counter {
  accessor count = 0;
}
</script>
<p>ok</p>`;

describe("patched TypeScript survives custom-grammar embeds", () => {
  it.each([
    ["astro", astro, ASTRO_SNIPPET],
    ["svelte", svelte, SVELTE_SNIPPET],
  ])("in %s, whichever is registered first", (language, host, code) => {
    for (const order of [
      [host, typescript],
      [typescript, host],
    ]) {
      const registry = createRegistry();
      for (const grammar of order) registerAll(registry, grammar);
      const html = registry.highlight(code, { language }).value;

      expect(html).toContain("language-typescript");
      expect(html).toContain('<span class="hljs-keyword">keyof</span>');
      expect(html).toContain('<span class="hljs-keyword">accessor</span>');
      expect(html).toContain('<span class="hljs-name">p</span>');
    }
  });
});
