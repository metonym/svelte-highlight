import hljsMathematica from "highlight.js/lib/languages/mathematica";
import mathematica from "../src/languages/mathematica.js";
import { matchesHljs } from "./_hljs-parity.ts";

// mathematica's "builtin-symbol" rule matches any identifier
// (`[a-zA-Z$][a-zA-Z0-9$]*`) but hljs guards it with an `on:begin` callback
// that only lets it through for recognized Mathematica built-ins - a check
// against a ~6000-word list (SYSTEM_SYMBOLS). The engine reproduces it
// declaratively as `beginWordSet` (Tokenizer#beginGuard in src/engine.js),
// extracted from the grammar's own source file at build time (see
// src/convert-language.js's `extractBeginWordSet`) since the word list lives
// in an outer module scope the compiled callback's own `toString()` can't
// reach.
const expectMatchesHljs = matchesHljs(hljsMathematica, mathematica);

describe("mathematica builtin-symbol word-list guard (beginWordSet)", () => {
  it("a recognized system symbol opens built_in", () => {
    const html = expectMatchesHljs("Sin[x]");
    expect(html).toContain("hljs-built_in");
  });

  it("an unrecognized identifier falls back to plain variable", () => {
    const html = expectMatchesHljs("notARealBuiltin[x]");
    expect(html).not.toContain("hljs-built_in");
    expect(html).toContain("hljs-variable");
  });
});
