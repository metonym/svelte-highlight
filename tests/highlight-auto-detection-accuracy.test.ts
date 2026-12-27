import { createRegistry, registerAll } from "../src/engine.js";
import allLanguages from "../src/languages/all.js";
import { SAMPLES } from "./detection-corpus.ts";

// A private registry, so the candidate order is always all.js order.
// Ties go to the first candidate, and other test files fill the shared
// registry in whatever order Bun happens to run them.
const registry = createRegistry();
for (const language of allLanguages) registerAll(registry, language);

// Samples that don't win against the full pool yet: a grammar with broader
// rules picks up more relevance (blade scores any `@word`). Restrict
// `languageNames` to detect among a known set. When a grammar change fixes
// one, its test fails: take it out of the set.
const KNOWN_AUTO_DETECT_GAPS = new Set([
  "prisma",
  "hcl",
  "bibtex",
  "bicep",
  "caddy",
  "clarity",
  "cue",
  "cypher",
  "d2",
  "dax",
  "dhall",
  "dotenv",
  "gleam",
  "groq",
  "jinja",
  "jsonnet",
  "just",
  "kql",
  "liquid",
  "logql",
  "mermaid",
  "move",
  "nickel",
  "nushell",
  "odin",
  "pkl",
  "promql",
  "razor",
  "rego",
  "rescript",
  "starlark",
  "traceql",
  "typst",
  "v",
  "vyper",
  "wgsl",
  "zig",
]);

describe("auto-detection against every grammar", () => {
  for (const [expected, code] of Object.entries(SAMPLES)) {
    if (KNOWN_AUTO_DETECT_GAPS.has(expected)) {
      it(`${expected}: known gap, does not yet win full-corpus auto-detect`, () => {
        const result = registry.highlightAuto(code);
        expect(result.language).not.toBe(expected);
      });
    } else {
      it(`${expected}: wins full-corpus auto-detect`, () => {
        const result = registry.highlightAuto(code);
        expect(result.language).toBe(expected);
      });
    }
  }

  it("every sample restricted to just itself always detects correctly", () => {
    // Sanity check: each language's own sample is unambiguous when it's the
    // only candidate - the gaps above are strictly about cross-language
    // relevance competition, not the samples themselves being unrecognizable.
    for (const [expected, code] of Object.entries(SAMPLES)) {
      const result = registry.highlightAuto(code, [expected]);
      expect(result.language).toBe(expected);
    }
  });
});
