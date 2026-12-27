import { createRegistry } from "../src/engine.js";
import javascript from "../src/languages/javascript.js";
import python from "../src/languages/python.js";

const registry = createRegistry();
registry.register(javascript.register);
registry.register(python.register);

const JS_SNIPPET = `function add(a, b) {
  // sums two numbers
  return a + b;
}
const result = add(1, 2);
console.log(\`result: \${result}\`);
`;

// Long enough to exceed DETECT_SAMPLE_LIMIT (8000 chars) many times over, so
// the truncated-scoring path is actually exercised, not just the code path
// that skips it for short inputs.
const LONG_JS = JS_SNIPPET.repeat(300);

describe("tokenizeAuto's per-candidate scoring sample limit", () => {
  it("still detects the correct language for input far past the sample limit", () => {
    const result = registry.tokenizeAuto(LONG_JS);

    expect(result.language).toBe("javascript");
  });

  it("returns events/relevance for the FULL document, not just the sample", () => {
    const truncated = registry.tokenizeAuto(LONG_JS);
    const full = registry.tokenize(LONG_JS, "javascript");

    expect(truncated.events).toEqual(full.events);
    expect(truncated.relevance).toEqual(full.relevance);
  });

  it("short input (below the limit) is unaffected", () => {
    const code = "def greet(name):\n    return f'hello {name}'\n";
    const result = registry.tokenizeAuto(code, ["javascript", "python"]);
    expect(result.language).toBe("python");
    expect(result.events).toEqual(registry.tokenize(code, "python").events);
  });
});
