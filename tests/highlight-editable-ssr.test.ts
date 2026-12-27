// @depends-on src/HighlightEditable.svelte
import { render } from "svelte/server";
import typescript from "../src/languages/typescript.js";
import "./svelte-server.ts";

const { default: HighlightEditable } =
  await import("../src/HighlightEditable.svelte");

describe("HighlightEditable SSR", () => {
  it("renders the raw code as escaped text instead of an empty block", () => {
    const { body } = render(HighlightEditable, {
      props: { language: typescript, code: "a < b" },
    });

    expect(body).not.toContain("<code></code>");
    expect(body).toContain("a &lt; b");
  });

  it("renders the tokens the dom engine paints, one span per line", () => {
    const { body } = render(HighlightEditable, {
      props: { language: typescript, code: "const a = 1;\nlet b;" },
    });

    expect(body).toContain('<span><span class="hljs-keyword">const</span> a');
    expect(body).toContain(
      '</span>\n<span><span class="hljs-keyword">let</span> b;</span>',
    );
  });

  it("renders the editor as a named multiline textbox", () => {
    const { body } = render(HighlightEditable, {
      props: { language: typescript, code: "x", readonly: true },
    });

    expect(body).toContain('role="textbox"');
    expect(body).toContain('aria-multiline="true"');
    expect(body).toContain('aria-readonly="true"');
    expect(body).toContain('aria-label="Code editor"');
  });
});
