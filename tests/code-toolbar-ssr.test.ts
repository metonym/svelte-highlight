// @depends-on src/CodeToolbar.svelte
import { render } from "svelte/server";
import "./svelte-server.ts";

const { default: CodeToolbar } = await import("../src/CodeToolbar.svelte");

describe("CodeToolbar SSR", () => {
  it("renders the language badge and title, with no aria-label when label is unset", () => {
    const { body } = render(CodeToolbar, {
      props: { languageName: "typescript", title: "app.ts" },
    });

    expect(body).toContain('role="toolbar"');
    expect(body).toMatch(
      /class="shl-toolbar hljs svelte-[\w-]+ shl-toolbar-sticky"/,
    );
    expect(body).toContain('data-language="typescript"');
    expect(body).toContain("typescript");
    expect(body).toContain('title="app.ts"');
    expect(body).not.toContain("aria-label");
  });

  it("renders aria-label when label is set", () => {
    const { body } = render(CodeToolbar, {
      props: { label: "Code actions" },
    });

    expect(body).toContain('aria-label="Code actions"');
  });

  it("omits the sticky class when sticky is false", () => {
    const { body } = render(CodeToolbar, {
      props: { sticky: false },
    });

    expect(body).toMatch(/class="shl-toolbar hljs svelte-[\w-]+"/);
  });

  it("keeps its own classes when the caller passes class", () => {
    const { body } = render(CodeToolbar, {
      props: { class: "mine", sticky: false },
    });

    expect(body).toMatch(/class="shl-toolbar hljs mine svelte-[\w-]+"/);
  });
});
