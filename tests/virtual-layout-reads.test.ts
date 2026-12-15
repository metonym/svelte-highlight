// @depends-on src/HighlightStream.svelte
// @depends-on src/HighlightVirtual.svelte
import path from "node:path";
import javascript from "../src/languages/javascript.js";
import {
  flushFrames,
  loadComponents,
  type Mounted,
  mountComponent,
} from "./svelte-dom.ts";

const { HighlightStream, HighlightVirtual } = await loadComponents(
  path.join(import.meta.dir, "../src"),
  ["HighlightStream", "HighlightVirtual"],
);

const lines = (n: number) =>
  Array.from({ length: n }, (_, i) => `let v${i} = ${i};`).join("\n");

// Each `scrollHeight` read forces a layout in a browser.
function countScrollHeightReads(mounted: Mounted) {
  const container = mounted.target.childNodes.find(
    (node) => node.nodeName === "PRE",
  );
  if (!container) throw new Error("no <pre> container");
  const counter = { reads: 0 };
  Object.defineProperty(container, "scrollHeight", {
    get() {
      counter.reads++;
      return 10_000;
    },
  });
  return counter;
}

// Lets syncs that wait on `tick()` run.
const settle = () => new Promise((resolve) => setTimeout(resolve, 0));

describe("virtualized layout reads", () => {
  it("HighlightVirtual reads no layout while the code only grows", async () => {
    const view = mountComponent(HighlightVirtual, {
      language: javascript,
      code: lines(5),
    });
    await settle();
    const counter = countScrollHeightReads(view);
    for (let n = 6; n <= 25; n++) view.set({ code: lines(n) });
    await settle();
    expect(counter.reads).toBe(0);
    view.destroy();
  });

  it("HighlightStream pins to the bottom once per frame, not per chunk", async () => {
    const stream = mountComponent(HighlightStream, {
      language: javascript,
      virtualize: true,
      autoScroll: true,
    });
    await settle();
    const counter = countScrollHeightReads(stream);
    for (let n = 1; n <= 20; n++) stream.update({ code: lines(n) });
    flushFrames();
    await settle();
    expect(counter.reads).toBe(1);
    stream.destroy();
  });
});
