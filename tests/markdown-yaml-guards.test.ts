import hljsFactory from "highlight.js/lib/core";
import hljsMarkdown from "highlight.js/lib/languages/markdown";
import hljsYaml from "highlight.js/lib/languages/yaml";
import { createRegistry } from "../src/engine.js";
import markdown from "../src/languages/markdown.js";
import yaml from "../src/languages/yaml.js";

// highlight.js 11.13 replaced regexes in markdown and yaml with `on:begin`
// / `on:end` callbacks to fix ReDoS. The engine reproduces them as
// `endAtLeastBegin`, `linkGuard`, `lineBefore` and `runLimit`.
const hljs = hljsFactory.newInstance();
hljs.registerLanguage("markdown", hljsMarkdown);
hljs.registerLanguage("yaml", hljsYaml);

const registry = createRegistry();
registry.register(markdown.register);
registry.register(yaml.register);

function expectMatchesHljs(code: string, language: string) {
  const expected = hljs.highlight(code, { language }).value;
  const actual = registry.highlight(code, { language }).value;
  expect(actual).toEqual(expected);
  return actual;
}

describe("markdown", () => {
  it("closes a fence only on a run at least as long as the opener", () => {
    const html = expectMatchesHljs(
      "````\n```\nstill code\n````\nafter",
      "markdown",
    );
    expect(html).toContain("still code\n````</span>");
  });

  it("opens a link only when it completes later on the line", () => {
    const html = expectMatchesHljs(
      "[plain] text\n[ref][id] and [abs](https://x.dev) and [rel](./a) and [](b)",
      "markdown",
    );
    expect(html.startsWith("[plain] text\n")).toBe(true);
    expect(html).toContain('<span class="hljs-link">https://x.dev</span>');
  });

  it("does not let a later line complete a link", () => {
    expectMatchesHljs("[a]\n(b)\n[c]\n[d]", "markdown");
  });
});

describe("yaml", () => {
  it("styles anchors and aliases only where a node can start", () => {
    const html = expectMatchesHljs("a: &x 1\nb: c &y\nd: e *z", "yaml");
    expect(html).toContain('<span class="hljs-meta">&amp;x</span>');
    expect(html).toContain('<span class="hljs-string">&amp;y</span>');
    expect(html).toContain('<span class="hljs-string">*z</span>');
  });

  it("drops an implicit key longer than 1024 characters", () => {
    // A key may contain spaces, so each word after the first can start one.
    const short = expectMatchesHljs(`${"k ".repeat(511)}k: v`, "yaml");
    expect(short).toContain('<span class="hljs-attr">');
    const long = expectMatchesHljs(`${"k ".repeat(512)}k: v`, "yaml");
    expect(long).not.toContain('<span class="hljs-attr">');
  });
});
