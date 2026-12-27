import { createRegistry } from "../src/engine.js";

import zig from "../src/languages/zig";

const registry = createRegistry();

registry.register(zig.register);

const highlight = (code: string) =>
  registry.highlight(code, { language: "zig" }).value;

test("zig highlights keywords", () => {
  const result = highlight("pub fn main() !void {\n  const x = 0;\n}");

  expect(result).toContain('<span class="hljs-keyword">pub</span>');
  expect(result).toContain('<span class="hljs-keyword">fn</span>');
  expect(result).toContain('<span class="hljs-keyword">const</span>');
});

test("zig highlights function names", () => {
  const result = highlight("fn add(a: i32, b: i32) i32 {\n  return a + b;\n}");

  expect(result).toContain('<span class="hljs-title function_">add</span>');
});

test("zig highlights @builtins", () => {
  const result = highlight(`const std = @import("std");`);

  expect(result).toContain('<span class="hljs-built_in">@import</span>');
});

test("zig highlights sized and named types", () => {
  const result = highlight(
    "var x: u32 = 0;\nvar y: f64 = 0;\nvar z: bool = true;",
  );

  expect(result).toContain('<span class="hljs-type">u32</span>');
  expect(result).toContain('<span class="hljs-type">f64</span>');
  expect(result).toContain('<span class="hljs-type">bool</span>');
});

test("zig highlights hex and binary number literals", () => {
  const result = highlight("const mask = 0xFF_00;\nconst flags = 0b1010;");

  expect(result).toContain('<span class="hljs-number">0xFF_00</span>');
  expect(result).toContain('<span class="hljs-number">0b1010</span>');
});

test("zig highlights literals", () => {
  const result = highlight(
    "const a = true;\nconst b = null;\nconst c = undefined;",
  );

  expect(result).toContain('<span class="hljs-literal">true</span>');
  expect(result).toContain('<span class="hljs-literal">null</span>');
  expect(result).toContain('<span class="hljs-literal">undefined</span>');
});

test("zig highlights the anyopaque type", () => {
  const result = highlight("fn f(p: *anyopaque) void {}");

  expect(result).toContain('<span class="hljs-type">anyopaque</span>');
});

test("zig highlights optional and error-union type modifiers", () => {
  const result = highlight(
    "fn foo() ?u32 {\n  return null;\n}\nfn bar() anyerror!void {\n  return;\n}",
  );

  expect(result).toContain('<span class="hljs-type">?</span>');
  expect(result).toContain('<span class="hljs-type">!</span>');
});

test("zig still highlights suspend resume nosuspend", () => {
  const result = highlight(
    "fn f() void {\n  nosuspend {\n    suspend {}\n    resume f;\n  }\n}",
  );

  expect(result).toContain('<span class="hljs-keyword">nosuspend</span>');
  expect(result).toContain('<span class="hljs-keyword">suspend</span>');
  expect(result).toContain('<span class="hljs-keyword">resume</span>');
});

test("zig treats usingnamespace async await as identifiers", () => {
  const result = highlight(
    "const usingnamespace = 1;\nconst async = 2;\nconst await = 3;",
  );

  expect(result).toContain("</span> usingnamespace = ");
  expect(result).toContain("</span> async = ");
  expect(result).toContain("</span> await = ");
});

test("zig highlights the addrspace keyword", () => {
  const result = highlight(
    "var p: *addrspace(.generic) u8 = undefined;\nfn f() addrspace(.generic) void {}",
  );

  expect(result).toContain('<span class="hljs-keyword">addrspace</span>');
  expect(result).toContain('<span class="hljs-type">u8</span>');
});

test("zig highlights labeled switch continue targets", () => {
  const result = highlight(
    "sw: switch (state) {\n    .start => continue :sw .end,\n    .end => break :sw,\n}",
  );

  expect(result).toContain('<span class="hljs-symbol">sw:</span>');
  expect(result).toContain('<span class="hljs-keyword">continue</span>');
  expect(result).toContain('<span class="hljs-symbol">:sw</span>');
});

test("zig highlights block and loop labels", () => {
  const result = highlight(
    "const x = blk: {\n    break :blk 1;\n};\nouter: inline for (xs) |x| {}",
  );

  expect(result).toContain('<span class="hljs-symbol">blk:</span>');
  expect(result).toContain('<span class="hljs-symbol">:blk</span>');
  expect(result).toContain('<span class="hljs-symbol">outer:</span>');
});

test("zig leaves struct fields and typed bindings unlabeled", () => {
  const result = highlight(
    "const P = struct { a: u8, b: struct { c: u8 } };\nconst n: u32 = 0;",
  );

  expect(result).not.toContain("hljs-symbol");
  expect(result).toContain('<span class="hljs-type">u8</span>');
});
