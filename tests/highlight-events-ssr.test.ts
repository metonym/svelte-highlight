// @depends-on src/Highlight.svelte src/HighlightAutoSync.svelte
/**
 * `Highlight` and `HighlightAutoSync` pass the scope-event stream (`events`)
 * to their `children` snippet, which renders on the server. `onhighlight`
 * runs in an effect, so only the e2e tests cover it.
 */
import { createRawSnippet } from "svelte";
import { render } from "svelte/server";
import { createRegistry, registerAll, type ScopeEvent } from "../src/engine.js";
import allLanguages from "../src/languages/all.js";
import typescript from "../src/languages/typescript.js";
import "./svelte-server.ts";

const { default: Highlight } = await import("../src/Highlight.svelte");
const { default: HighlightAutoSync } =
  await import("../src/HighlightAutoSync.svelte");

/** Independent registry mirroring what the shared components register onto. */
const registry = createRegistry();
registerAll(registry, typescript);
for (const language of allLanguages) registerAll(registry, language);

const children = createRawSnippet<[{ events: ScopeEvent[] }]>((props) => ({
  render: () => JSON.stringify(props().events),
}));

describe("`children` gets events that match the registry's events", () => {
  it("Highlight", () => {
    const code = "const add = (a, b) => a + b;";
    const { body } = render(Highlight, {
      props: { language: typescript, code, children },
    });
    const expected = registry.highlight(code, {
      language: "typescript",
    }).events;

    expect(body).toContain(JSON.stringify(expected));
  });

  it("HighlightAutoSync", () => {
    const code = "const add = (a, b) => a + b;";
    const { body } = render(HighlightAutoSync, { props: { code, children } });
    const detected = registry.highlightAuto(code);
    const expected = registry.highlight(code, {
      language: detected.language as string,
    }).events;

    expect(body).toContain(JSON.stringify(expected));
  });
});
