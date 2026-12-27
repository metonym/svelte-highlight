import type { ScopeEvent } from "../src/engine.d.ts";
import { createRegistry, renderHtml, TEXT } from "../src/engine.js";
import javascript from "../src/languages/javascript.js";
import {
  markLines,
  markPattern,
  markWhitespace,
  transformEvents,
} from "../src/transformers.js";

const registry = createRegistry();
registry.register(javascript.register);

const textOf = (events: ScopeEvent[]) =>
  events.map((e) => (e.t === TEXT ? e.v : "")).join("");

describe("transformEvents", () => {
  it("is a no-op with no transforms", () => {
    const { events } = registry.tokenize("const x = 1;", "javascript");
    expect(transformEvents(events, [])).toEqual(events);
  });
});

describe("markPattern", () => {
  it("wraps exactly one match, preserving TEXT concatenation", () => {
    const { events } = registry.tokenize("const x = 1;", "javascript");

    const out = markPattern(/\bconst\b/g, "kw")(events);
    expect(textOf(out)).toBe("const x = 1;");

    const opens = out.filter((e) => e.t === 1 && e.s === "kw");
    expect(opens).toHaveLength(1);
  });

  it("throws on a non-global pattern", () => {
    expect(() => markPattern(/const/, "kw")).toThrow();
  });
});

describe("markWhitespace", () => {
  it("marks a tab and trailing spaces", () => {
    const events = [{ t: TEXT, v: "a\t\nb  \n" } as const];
    const out = markWhitespace()(events);

    const tabOpens = out.filter((e) => e.t === 1 && e.s === "ws-tab");
    const trailingOpens = out.filter((e) => e.t === 1 && e.s === "ws-trailing");
    expect(tabOpens).toHaveLength(1);
    expect(trailingOpens).toHaveLength(2);

    expect(textOf(out)).toBe("a\t\nb  \n");
  });
});

describe("markLines", () => {
  it("is a no-op with no decorated lines", () => {
    const { events } = registry.tokenize("const x = 1;", "javascript");
    expect(markLines({})(events)).toEqual(events);
  });

  it("stays balanced and resumes a scope spanning into a decorated line", () => {
    const code = "/* block\n   comment */\nconsole.log(3);\n";
    const { events } = registry.tokenize(code, "javascript");

    const out = markLines({ 2: "mark" })(events);

    expect(renderHtml(out)).toBe(
      '<span class="hljs-comment">/* block\n</span><span class="hljs-mark"><span class="hljs-comment">   comment */</span></span>\n<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-number">3</span>);\n',
    );
  });
});
