// @depends-on src/Highlight.svelte src/HighlightAuto.svelte src/HighlightSvelte.svelte src/AnsiOutput.svelte src/HighlightEditable.svelte src/HighlightStream.svelte src/MarkdownStream.svelte
import path from "node:path";
import { render } from "svelte/server";
import typescript from "../src/languages/typescript.js";
import "./svelte-server.ts";

const srcDir = path.join(import.meta.dir, "../src");

describe("non-string code does not crash hljs during SSR", () => {
  it("Highlight renders a number without throwing", async () => {
    const { default: Highlight } = await import(
      path.join(srcDir, "Highlight.svelte")
    );

    const { body } = render(Highlight, {
      props: { language: typescript, code: 42 },
    });

    expect(body).toContain("42");
  });

  it("Highlight renders undefined code as empty output without throwing", async () => {
    const { default: Highlight } = await import(
      path.join(srcDir, "Highlight.svelte")
    );

    expect(() =>
      render(Highlight, {
        props: { language: typescript, code: undefined },
      }),
    ).not.toThrow();
  });

  it("HighlightAuto renders a number without throwing", async () => {
    const { default: HighlightAuto } = await import(
      path.join(srcDir, "HighlightAuto.svelte")
    );

    expect(() =>
      render(HighlightAuto, {
        props: { code: 42 },
      }),
    ).not.toThrow();
  });

  it("HighlightSvelte renders a number without throwing", async () => {
    const { default: HighlightSvelte } = await import(
      path.join(srcDir, "HighlightSvelte.svelte")
    );

    expect(() =>
      render(HighlightSvelte, {
        props: { code: 42 },
      }),
    ).not.toThrow();
  });

  it.each([
    "AnsiOutput",
    "HighlightEditable",
    "HighlightStream",
    "MarkdownStream",
  ])("%s renders null, undefined and a number", async (name) => {
    const { default: component } = await import(
      path.join(srcDir, `${name}.svelte`)
    );
    for (const code of [null, undefined, 42]) {
      const { body } = render(component, {
        props: { language: typescript, code, text: code },
      });
      expect(body.replace(/<[^>]*>/g, "").includes("42")).toBe(code === 42);
    }
  });
});
