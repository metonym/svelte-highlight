// @depends-on src/Highlight.svelte src/HighlightAuto.svelte src/HighlightAutoSync.svelte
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

  it("HighlightAutoSync renders a number without throwing", async () => {
    const { default: HighlightAutoSync } = await import(
      path.join(srcDir, "HighlightAutoSync.svelte")
    );

    expect(() =>
      render(HighlightAutoSync, {
        props: { code: 42 },
      }),
    ).not.toThrow();
  });
});
