import {
  createDomLinePainter,
  lineHtmlFromEvents,
  patchLineHtml,
} from "../src/editable-dom-paint.js";
import { createRegistry, registerAll } from "../src/engine.js";
import {
  parseIncremental,
  reparseIncremental,
} from "../src/incremental-tokenize.js";
import * as languages from "../src/languages/index.js";
import { CUSTOM_SNIPPETS } from "./differential-corpus.ts";

const registry = createRegistry();
for (const language of Object.values(languages))
  registerAll(registry, language);

function eventsFor(code: string) {
  return registry.tokenize(code, "javascript").events;
}

function expectMatchesFullPaint(versions: string[]) {
  const painter = createDomLinePainter();
  let state = parseIncremental(registry, "javascript", "");
  for (const code of versions) {
    state = reparseIncremental(registry, "javascript", state, code);
    expect(
      painter.paint(state.events, code, "javascript", state.reuse),
    ).toEqual(lineHtmlFromEvents(state.events, code));
  }
}

describe("createDomLinePainter", () => {
  it("character-by-character append stays equivalent to full paint", () => {
    const target =
      "export function sum(xs) {\n  return xs.reduce((a, b) => a + b, 0);\n}\n";
    expectMatchesFullPaint(
      Array.from(target, (_, i) => target.slice(0, i + 1)),
    );
  });

  it("matches full paint across append → mid-edit → append", () => {
    const edited = "const a = 99;\nconst b = 2;\n";
    expectMatchesFullPaint([
      "const a = 1;\n",
      "const a = 1;\nconst b = 2;\n",
      edited,
      `${edited}const c = 3;\n`,
      `${edited}const c = 3;\nconsole.log(a + b + c);\n`,
    ]);
  });

  it("repaints from scratch after a language change or reset", () => {
    const painter = createDomLinePainter();
    const code = "x = 1\n";
    painter.paint(eventsFor(code), code, "javascript");
    const python = registry.tokenize(code, "python").events;
    expect(painter.paint(python, code, "python")).toEqual(
      lineHtmlFromEvents(python, code),
    );
    painter.reset();
    const js = eventsFor(code);
    expect(painter.paint(js, code, "javascript")).toEqual(
      lineHtmlFromEvents(js, code),
    );
  });
});

describe("patchLineHtml", () => {
  // Deterministic PRNG so failures reproduce.
  function rng(seed: number) {
    let state = seed;
    return () => {
      state = (state * 1103515245 + 12345) & 0x7fffffff;
      return state / 0x7fffffff;
    };
  }

  const inserts = [
    "x",
    "\n",
    "/*",
    "*/",
    "`",
    "${",
    "}",
    '"',
    "'",
    "// ",
    "<div>",
    "</div>",
    "\n\n",
    "return a;\n",
    "<!--",
    "-->",
    "```",
  ];

  function fuzz(
    languageName: string,
    base: string,
    seed: number,
    withReuse = true,
  ) {
    const random = rng(seed);
    const painter = createDomLinePainter();
    let code = base;
    let state = parseIncremental(registry, languageName, code);
    painter.paint(state.events, code, languageName);
    let at = 0;
    for (let step = 0; step < 60; step++) {
      // Half the edits land near the last one, like typing in one spot.
      at =
        random() < 0.5
          ? Math.min(
              code.length,
              Math.max(0, at + Math.floor(random() * 5) - 2),
            )
          : Math.floor(random() * code.length);
      if (random() < 0.35 && code.length > 0) {
        const length = 1 + Math.floor(random() * 4);
        code = code.slice(0, at) + code.slice(at + length);
      } else {
        const text = inserts[Math.floor(random() * inserts.length)] as string;
        code = code.slice(0, at) + text + code.slice(at);
      }
      state = reparseIncremental(registry, languageName, state, code);
      const lines = painter.paint(
        state.events,
        code,
        languageName,
        withReuse ? state.reuse : undefined,
      );
      expect(lines).toEqual(lineHtmlFromEvents(state.events, code));
    }
  }

  it("matches a full repaint across random mid-document edits", () => {
    const js =
      "function add(a, b) {\n  // sum\n  return `${a + b}`;\n}\n/* block\ncomment */\nconst s = 'x';\n".repeat(
        6,
      );
    for (let seed = 1; seed <= 12; seed++) fuzz("javascript", js, seed);
    // Without `reuse`, the changed span comes from comparing events.
    for (let seed = 1; seed <= 4; seed++) fuzz("javascript", js, seed, false);
    for (const language of ["xml", "markdown", "css", "python", "svelte"]) {
      const snippet = CUSTOM_SNIPPETS[language] ?? js;
      for (let seed = 1; seed <= 4; seed++) fuzz(language, snippet, seed);
    }
  });

  it("re-renders through the end when different scopes reach the tail", () => {
    const tail = "\nb\nc";
    const shared = { t: 0, v: tail } as const;
    const prevEvents = [{ t: 0, v: "a" } as const, shared];
    const prevLines = lineHtmlFromEvents(prevEvents, `a${tail}`);
    // Same tail event object, but now inside an open scope.
    const events = [
      { t: 1, s: "comment" } as const,
      { t: 0, v: "a" } as const,
      shared,
      { t: 2 } as const,
    ];
    expect(patchLineHtml(prevEvents, prevLines, events, `a${tail}`)).toEqual(
      lineHtmlFromEvents(events, `a${tail}`),
    );
  });

  it("returns the previous lines when the events are unchanged", () => {
    const code = "const a = 1;\n";
    const events = eventsFor(code);
    const lines = lineHtmlFromEvents(events, code);
    expect(patchLineHtml(events, lines, events, code)).toBe(lines);
  });
});
