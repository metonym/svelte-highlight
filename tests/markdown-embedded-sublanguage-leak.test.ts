/**
 * `Tokenizer.subContinuations` (src/engine.js) keeps a sub-language's state
 * so a streamed region can resume. It must resume only the region that began
 * at the same position. Without that check, an inline HTML tag that leaves
 * xml mid-attribute leaks its state into the next, unrelated tag, unlike hljs.
 */
import { createRegistry, registerAll, renderHtml } from "../src/engine.js";
import * as languages from "../src/languages/index.js";

const registry = createRegistry();
for (const language of Object.values(languages)) {
  registerAll(registry, language);
}

// An earlier inline tag whose `>` lands inside an xml-unterminated
// attribute value, so its embedded xml sub-parse ends with an open frame -
// primes `subContinuations["xml"]` with that leftover state.
const PRIMING_LINE =
  'Some prose with <div data-x="unterminated> and more text.';

// A later, textually independent inline tag that should parse fresh
// regardless of what unrelated tags came before it.
const UNRELATED_LINE = "More prose with <span>hello</span> and more.";

describe("markdown embedded-sublanguage state leak (regression)", () => {
  it("an unrelated tag's HTML tokenizes the same with or without an earlier priming tag", () => {
    const isolated = renderHtml(
      registry.tokenize(UNRELATED_LINE, "markdown").events,
    );
    const primed = renderHtml(
      registry.tokenize(`${PRIMING_LINE}\n\n${UNRELATED_LINE}`, "markdown")
        .events,
    );

    // The unrelated line's own rendered slice should be identical
    // regardless of what unrelated content precedes it in the document.
    expect(primed.endsWith(isolated)).toBe(true);
  });

  it("parses the later tag's name/attr structure instead of treating it as a continued string", () => {
    const code = `${PRIMING_LINE}\n\n${UNRELATED_LINE}`;
    const html = renderHtml(registry.tokenize(code, "markdown").events);

    // Leaked continuation used to render "<span>" as one hljs-string
    // token (still "inside" the first tag's unterminated attribute)
    // instead of a fresh tag with its own name/punctuation scopes.
    expect(html).toContain('<span class="hljs-name">span</span>');
    expect(html).not.toContain('<span class="hljs-string">&lt;span&gt;</span>');
  });
});
