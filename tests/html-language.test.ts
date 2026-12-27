import xml from "svelte-highlight/languages/xml";
import { createRegistry, registerAll } from "../src/engine.js";
import html from "../src/languages/html";

const registry = createRegistry();
registerAll(registry, html);
const highlight = (code: string) =>
  registry.highlight(code, { language: "html" }).value;

const styleScriptSnippet = `<style>.content { display: flex; }</style>
<script>const x = 1;</script>`;

const markupSnippet = `<!DOCTYPE html>
<!-- comment -->
<div id="main" class='page'>Hello &amp; world</div>`;

test("html highlights embedded CSS and JavaScript", () => {
  const result = highlight(styleScriptSnippet);

  expect(result).toContain(
    '<span class="language-css"><span class="hljs-selector-class">.content</span>',
  );
  expect(result).toContain(
    '<span class="language-javascript"><span class="hljs-keyword">const</span>',
  );
});

test("html highlights basic markup", () => {
  const result = highlight(markupSnippet);

  expect(result).toContain(
    '<span class="hljs-meta">&lt;!DOCTYPE html&gt;</span>',
  );
  expect(result).toContain(
    '<span class="hljs-comment">&lt;!-- comment --&gt;</span>',
  );
  expect(result).toContain(
    '<span class="hljs-attr">id</span>=<span class="hljs-string">&quot;main&quot;</span>',
  );
  expect(result).toContain('<span class="hljs-symbol">&amp;amp;</span>');
});

test("html treats CDATA sections as opaque, not tags", () => {
  const cdataSnippet = "<data><![CDATA[if (a < b) { return; }]]></data>";

  const result = highlight(cdataSnippet);

  expect(result).toContain(
    '<span class="hljs-comment">&lt;![CDATA[if (a &lt; b) { return; }]]&gt;</span>',
  );
  expect(result).not.toContain(
    '<span class="hljs-tag">&lt;<span class="hljs-name">b</span>',
  );
});

test("html does not tag-parse literal < inside textarea and title", () => {
  const rawTextSnippet = "<textarea>1 < 2</textarea><title>a < b</title>";

  const result = highlight(rawTextSnippet);

  expect(result).not.toContain(
    '<span class="hljs-tag">&lt;<span class="hljs-name">2</span>',
  );
  expect(result).not.toContain(
    '<span class="hljs-tag">&lt;<span class="hljs-name">b</span>',
  );
  expect(result).toContain("1 &lt; 2");
  expect(result).toContain("a &lt; b");
});

test("xml alone does not highlight embedded CSS and JavaScript", () => {
  const isolated = createRegistry();
  registerAll(isolated, xml);

  const result = isolated.highlight(styleScriptSnippet, {
    language: "xml",
  }).value;

  expect(result).not.toContain("language-css");
  expect(result).not.toContain("language-javascript");
});
