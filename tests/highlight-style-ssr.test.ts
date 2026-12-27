// @depends-on src/HighlightStyle.svelte
/**
 * SSR coverage for `HighlightStyle`'s `ThemePalette` object path: no
 * `<style>` tag / `<svelte:head>` content, inline vars present on the
 * wrapper, and the string path's legacy output is unchanged.
 */
import { render } from "svelte/server";
import "./svelte-server.ts";

const { default: HighlightStyle } =
  await import("../src/HighlightStyle.svelte");

const lightPalette = {
  name: "test-light",
  colorScheme: "light" as const,
  vars: { "--shl-fg": "#000000", "--shl-bg": "#ffffff" },
};

const darkPalette = {
  name: "test-dark",
  colorScheme: "dark" as const,
  vars: { "--shl-fg": "#ffffff", "--shl-bg": "#000000" },
};

describe("HighlightStyle SSR", () => {
  it("inlines vars on the wrapper and renders no <style>/<svelte:head> content for a single palette", () => {
    const { head, body } = render(HighlightStyle, {
      props: { theme: lightPalette },
    });

    expect(head).not.toContain("<style>");
    expect(body).not.toContain("<style>");
    expect(body).toContain("--shl-fg:#000000");
    expect(body).toContain("--shl-bg:#ffffff");
    expect(body).toContain("color-scheme:light");
  });

  it("merges a light/dark palette pair via an @supports light-dark() override, with a plain light baseline inline", () => {
    const { head, body } = render(HighlightStyle, {
      props: { light: lightPalette, dark: darkPalette, mode: "auto" },
    });

    expect(head).toContain("<style>");
    expect(head).toContain("@supports");
    expect(head).toContain("light-dark(#000000, #ffffff) !important");
    expect(body).toContain("--shl-fg:#000000");
    expect(body).not.toContain("light-dark(");
  });

  it("keeps the legacy string path unchanged: scoped <style> in head, no inline vars", () => {
    const { head, body } = render(HighlightStyle, {
      props: { theme: "<style>.hljs{color:red}</style>" },
    });

    expect(head).toContain("<style>");
    expect(head).toContain(".hljs{color:red}");
    expect(body).not.toContain("--shl-");
  });
});
