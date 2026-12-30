// @depends-on src/*.svelte
import { render } from "svelte/server";
import { loadForServer } from "./_ssr.ts";

test.each([
  "AnsiOutput",
  "CodeWindow",
  "FileTabs",
  "HighlightStyle",
  "MarkdownStream",
])("%s keeps its own class when `class` is undefined", async (name) => {
  const { default: component } = await loadForServer(name);
  const rootClass = (props: object) =>
    render(component, {
      props: { files: ["a.ts"], text: "a", theme: "a", ...props },
    }).body.match(/<(?:div|pre)\b[^>]*? class="([^"]*)"/)?.[1];

  const own = rootClass({});
  expect(own).toBeTruthy();
  expect(rootClass({ class: undefined })).toBe(own);
});
