// @depends-on src/*.svelte
import { render } from "svelte/server";
import { createDiffController } from "../src/diff-controller.js";
import "./svelte-server.ts";

const files = [{ path: "a.ts", name: "a.ts", before: "a", after: "b" }];

async function rootClass(name: string, props: object) {
  const { default: component } = await import(`../src/${name}.svelte`);
  const { body } = render(component, {
    props: {
      files,
      diff: createDiffController(),
      theme: "a",
      ...props,
    },
  });
  return body.match(/<(?:div|pre|section|span)\b[^>]*? class="([^"]*)"/)?.[1];
}

describe("the root element's class", () => {
  it.each([
    "AnsiOutput",
    "CodeWindow",
    "FileTabs",
    "HighlightStyle",
    "MarkdownStream",
  ])("%s keeps its own when `class` is undefined", async (name) => {
    const own = await rootClass(name, {});
    expect(own).toBeTruthy();
    expect(await rootClass(name, { class: undefined })).toBe(own);
  });

  it.each([
    "DiffFileList",
    "DiffMinimap",
    "DiffStats",
    "DiffView",
    "HighlightDiff",
  ])("%s takes an array", async (name) => {
    const names = await rootClass(name, { class: ["x", { y: true }] });
    expect(names?.split(" ")).toEqual(expect.arrayContaining(["x", "y"]));
  });
});
