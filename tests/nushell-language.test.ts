import { createRegistry } from "../src/engine.js";

import nushell from "../src/languages/nushell";

const registry = createRegistry();

registry.register(nushell.register);

const highlight = (code: string) =>
  registry.highlight(code, { language: "nushell" }).value;

test("nushell highlights keywords", () => {
  const result = highlight("let x = 1\nmut y = 2");

  expect(result).toContain('<span class="hljs-keyword">let</span>');
  expect(result).toContain('<span class="hljs-keyword">mut</span>');
});

test("nushell highlights builtin commands", () => {
  const result = highlight("ls | where size > 10 | sort-by name");

  expect(result).toContain('<span class="hljs-built_in">ls</span>');
  expect(result).toContain('<span class="hljs-built_in">where</span>');
  expect(result).toContain('<span class="hljs-built_in">sort-by</span>');
});

test("nushell highlights command definitions", () => {
  const result = highlight("def greet [] { print hi }");

  expect(result).toContain('<span class="hljs-keyword">def</span>');
  expect(result).toContain('<span class="hljs-title function_">greet</span>');
});

test("nushell highlights export-env and hide-env", () => {
  const result = highlight("export-env { $env.FOO = 1 }\nhide-env FOO");

  expect(result).toContain('<span class="hljs-keyword">export-env</span>');
  expect(result).toContain('<span class="hljs-keyword">hide-env</span>');
});

test("nushell still title-matches legacy def-env", () => {
  const result = highlight("def-env myFunction [] { print hi }");

  expect(result).toContain(
    '<span class="hljs-title function_">myFunction</span>',
  );
  expect(result).not.toContain(
    '<span class="hljs-title function_">-env</span>',
  );
});

test("nushell highlights variables", () => {
  const result = highlight("print $greeting");

  expect(result).toContain('<span class="hljs-variable">$greeting</span>');
});

test("nushell highlights flags", () => {
  const result = highlight("ls --all -l");

  expect(result).toContain('<span class="hljs-symbol"> --all</span>');
  expect(result).toContain('<span class="hljs-symbol"> -l</span>');
});

test("nushell highlights numbers with units", () => {
  const result = highlight("let dur = 5min\nlet size = 1kb");

  expect(result).toContain('<span class="hljs-number">5min</span>');
  expect(result).toContain('<span class="hljs-number">1kb</span>');
});

test("nushell highlights interpolated strings", () => {
  const result = highlight('let name = "world"\nprint $"Hello ($name)!"');

  expect(result).toContain(
    '<span class="hljs-string">$&quot;Hello <span class="hljs-subst">(<span class="hljs-variable">$name</span>)</span>!&quot;</span>',
  );
});

test("nushell interpolation balances nested parens", () => {
  const result = highlight('let x = $"Sum: (1 + (2 * 3))"');

  expect(result).toContain(
    '<span class="hljs-subst">(1 + <span class="hljs-subst">(2 * 3)</span>)</span>',
  );
});

test("nushell highlights raw strings without treating them as comments", () => {
  const result = highlight("let path = r#'C:\\Users\\test'#");

  expect(result).toContain(
    '<span class="hljs-string">r#&#x27;C:\\Users\\test&#x27;#</span>',
  );
  expect(result).not.toContain("hljs-comment");
});

test("nushell highlights hex, binary, and octal integers", () => {
  const result = highlight("let m = 0x1F + 0b101 + 0o17 + 0xdead_beef");

  expect(result).toContain('<span class="hljs-number">0x1F</span>');
  expect(result).toContain('<span class="hljs-number">0b101</span>');
  expect(result).toContain('<span class="hljs-number">0o17</span>');
  expect(result).toContain('<span class="hljs-number">0xdead_beef</span>');
});

test("nushell highlights date and datetime literals as one token", () => {
  const result = highlight(
    "let d = 2024-01-01\nlet t = 2024-01-01T00:00:00Z\nlet z = 2024-01-01T12:30:00.5+02:00",
  );

  expect(result).toContain('<span class="hljs-number">2024-01-01</span>');
  expect(result).toContain(
    '<span class="hljs-number">2024-01-01T00:00:00Z</span>',
  );
  expect(result).toContain(
    '<span class="hljs-number">2024-01-01T12:30:00.5+02:00</span>',
  );
});

test("nushell highlights a quoted command name as a single title", () => {
  const result = highlight('def "my cmd" [name: string] { $name }');

  expect(result).toContain(
    '<span class="hljs-title function_">&quot;my cmd&quot;</span>',
  );
  expect(result).not.toContain('<span class="hljs-title function_">my</span>');
});
