// @depends-on src/Highlight.svelte src/HighlightAutoSync.svelte
/**
 * `Highlight` and `HighlightAutoSync` pass the scope-event stream (`events`)
 * to their `children` snippet, which renders on the server. `onhighlight`
 * runs in an effect, so only the e2e tests cover it.
 */
import fs from "node:fs";
import path from "node:path";
import { render } from "svelte/server";
import { createRegistry, registerAll } from "../src/engine.js";
import allLanguages from "../src/languages/all.js";
import typescript from "../src/languages/typescript.js";
import "./svelte-server.ts";

const srcDir = path.join(import.meta.dir, "../src");

/** Independent registry mirroring what the shared components register onto. */
const registry = createRegistry();
registerAll(registry, typescript);
for (const language of allLanguages) registerAll(registry, language);

/**
 * Writes a temp `.svelte` wrapper alongside the real components (so its
 * relative import resolves), imports it, and deletes it afterward.
 */
async function importWrapper(name: string, source: string) {
  const wrapperPath = path.join(srcDir, `.tmp-${name}.svelte`);
  fs.writeFileSync(wrapperPath, source);
  try {
    return await import(wrapperPath);
  } finally {
    fs.unlinkSync(wrapperPath);
  }
}

describe("`children` gets events that match the registry's events", () => {
  it("Highlight", async () => {
    const { default: Wrapper } = await importWrapper(
      "highlight-events",
      `<script>
  import Highlight from "./Highlight.svelte";
  const { language, code } = $props();
</script>
<Highlight {language} {code}>{#snippet children({ events })}{@html JSON.stringify(events)}{/snippet}</Highlight>
`,
    );

    const code = "const add = (a, b) => a + b;";
    const { body } = render(Wrapper, { props: { language: typescript, code } });
    const expected = registry.highlight(code, {
      language: "typescript",
    }).events;

    expect(body).toContain(JSON.stringify(expected));
  });

  it("HighlightAutoSync", async () => {
    const { default: Wrapper } = await importWrapper(
      "highlight-auto-events",
      `<script>
  import HighlightAutoSync from "./HighlightAutoSync.svelte";
  const { code } = $props();
</script>
<HighlightAutoSync {code}>{#snippet children({ events })}{@html JSON.stringify(events)}{/snippet}</HighlightAutoSync>
`,
    );

    const code = "const add = (a, b) => a + b;";
    const { body } = render(Wrapper, { props: { code } });
    const detected = registry.highlightAuto(code);
    const expected = registry.highlight(code, {
      language: detected.language as string,
    }).events;

    expect(body).toContain(JSON.stringify(expected));
  });
});
