import patchedJavascript from "../scripts/hljs-patches/javascript.js";
import javascript from "../src/languages/javascript.js";
import { matchesHljs } from "./_hljs-parity.ts";

// scripts/hljs-patches/javascript.js: `globalThis` and the modern runtime
// globals `fetch` / `queueMicrotask` / `structuredClone`.
const expectMatchesHljs = matchesHljs(patchedJavascript.register, javascript);

describe("javascript grammar patch", () => {
  it("styles globalThis like window and self", () => {
    const html = expectMatchesHljs("globalThis.foo = window.foo;");
    expect(html).toContain(
      '<span class="hljs-variable language_">globalThis</span>',
    );
    expect(html).toContain(
      '<span class="hljs-variable language_">window</span>',
    );
  });

  it("styles fetch, queueMicrotask, and structuredClone calls as built-ins", () => {
    const html = expectMatchesHljs(
      "const res = await fetch(url);\nqueueMicrotask(() => structuredClone(obj));",
    );
    expect(html).toContain('<span class="hljs-built_in">fetch</span>(url)');
    expect(html).toContain(
      '<span class="hljs-built_in">queueMicrotask</span>(',
    );
    expect(html).toContain(
      '<span class="hljs-built_in">structuredClone</span>(obj)',
    );
  });

  it("still styles a user-defined call as a function title", () => {
    const html = expectMatchesHljs("fetchUser(id); setTimeout(tick, 1);");
    expect(html).toContain(
      '<span class="hljs-title function_">fetchUser</span>',
    );
    expect(html).toContain('<span class="hljs-built_in">setTimeout</span>');
  });
});
