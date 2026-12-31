import { render } from "svelte/server";
import typescript from "../src/languages/typescript.js";
import "./svelte-server.ts";

const { default: Highlight } = await import("../src/Highlight.svelte");
const { default: HighlightAuto } = await import("../src/HighlightAuto.svelte");
const { default: HighlightAutoSync } =
  await import("../src/HighlightAutoSync.svelte");

describe("non-string code does not crash hljs during SSR", () => {
  it.each([
    ["Highlight", 42, Highlight, "42</span></code>"],
    ["Highlight", undefined, Highlight, 'aria-label="Code"></code>'],
    ["HighlightAuto", 42, HighlightAuto, ">42</code>"],
    ["HighlightAutoSync", 42, HighlightAutoSync, "42</span></code>"],
  ])("%s renders %p", (_name, code, component, expected) => {
    const { body } = render(component as any, {
      props: { language: typescript, code },
    });
    expect(body.replace(/<!--[^]*?-->/g, "")).toContain(expected);
  });
});
