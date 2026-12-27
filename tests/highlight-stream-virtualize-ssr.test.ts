// @depends-on src/HighlightStream.svelte
import { render } from "svelte/server";
import typescript from "../src/languages/typescript.js";
import "./svelte-server.ts";

const { default: HighlightStream } =
  await import("../src/HighlightStream.svelte");

describe("HighlightStream `virtualize` SSR", () => {
  it("renders the full code as plain escaped text, not tokenized HTML", () => {
    const lines = Array.from({ length: 50 }, (_, i) => `const x${i} = ${i};`);
    const code = `${lines.join("\n")}\na < b`;

    const { body } = render(HighlightStream, {
      props: { language: typescript, code, virtualize: true },
    });

    // No tokenization: no scope spans, no windowed-line markup (the hidden
    // line-height probe legitimately renders even pre-hydration, but it
    // carries no `data-line`).
    expect(body).not.toContain("hljs-keyword");
    expect(body).not.toContain("data-line");
    expect(body).not.toContain("shl-virtual-sizer");
    expect(body).not.toContain("shl-virtual-window");

    // The full document is present, plain-text-escaped.
    expect(body).toContain("a &lt; b");
    for (const line of lines) expect(body).toContain(line);
  });

  it("non-virtualized SSR is unaffected (still highlights up front)", () => {
    const { body } = render(HighlightStream, {
      props: { language: typescript, code: "const a: number = 1;" },
    });

    expect(body).toContain("hljs-keyword");
    expect(body).not.toContain("shl-virtual");
  });
});
