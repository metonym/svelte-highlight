// @depends-on scripts/hljs-patches/*
import hljsFactory from "highlight.js/lib/core";
import { createRegistry } from "../src/engine.js";
import { resolveLanguageName } from "../src/fence.js";

const PATCHES: [name: string, aliases: string[], code: string][] = [
  [
    "bash",
    ["shellscript"],
    `#!/usr/bin/env bash
set -euo pipefail
for f in "$@"; do
  if [[ -f "$f" ]]; then
    echo "found: $f"
  fi
done`,
  ],
  [
    "handlebars",
    ["mustache"],
    `<h1>{{title}}</h1>
{{#items}}
  <li>{{name}}: {{{description}}}</li>
{{/items}}
{{^items}}<p>No items.</p>{{/items}}
{{! a comment }}`,
  ],
  [
    "json",
    ["jsonl", "ndjson"],
    `{"id": 1, "event": "signup", "ok": true}
{"id": 2, "event": "login", "ok": false, "tags": ["web", null]}
{"id": 3, "event": "logout", "ms": 42.5}`,
  ],
  [
    "lisp",
    ["emacs-lisp", "elisp"],
    `;; Toggle line numbers in programming modes.
(defun my/enable-line-numbers ()
  "Turn on line numbers."
  (display-line-numbers-mode 1))

(add-hook 'prog-mode-hook #'my/enable-line-numbers)
(setq fill-column 80)`,
  ],
  [
    "mathematica",
    ["wolfram"],
    `(* Sum of squares *)
f[n_Integer] := Sum[k^2, {k, 1, n}]
Table[f[n], {n, 1, 5}]
Plot[Sin[x], {x, 0, 2 Pi}]`,
  ],
  [
    "objectivec",
    ["objective-c"],
    `#import <Foundation/Foundation.h>

@interface Greeter : NSObject
@property (nonatomic, copy) NSString *name;
- (void)greet;
@end

@implementation Greeter
- (void)greet {
  NSLog(@"Hello, %@", self.name);
}
@end`,
  ],
  [
    "verilog",
    ["systemverilog"],
    `module counter #(parameter WIDTH = 8) (
  input  logic clk, rst,
  output logic [WIDTH-1:0] count
);
  always_ff @(posedge clk) begin
    if (rst) count <= '0;
    else     count <= count + 1;
  end
endmodule`,
  ],
  [
    "vim",
    ["vimscript", "viml"],
    `" Strip trailing whitespace on save.
function! StripTrailing() abort
  let l:pos = getpos('.')
  %s/\\s\\+$//e
  call setpos('.', l:pos)
endfunction
autocmd BufWritePre * call StripTrailing()`,
  ],
];

describe("grammar patches that only add aliases", () => {
  it.each(PATCHES)("%s", async (name, aliases, code) => {
    const [stockGrammar, patch, grammar] = await Promise.all([
      import(`highlight.js/lib/languages/${name}`),
      import(`../scripts/hljs-patches/${name}.js`),
      import(`../src/languages/${name}.js`),
    ]);
    const stock = hljsFactory.newInstance();
    stock.registerLanguage(name, stockGrammar.default);
    const patched = hljsFactory.newInstance();
    patched.registerLanguage(name, patch.default.register);
    const registry = createRegistry();
    registry.register(grammar.default.register);

    const expected = stock.highlight(code, { language: name }).value;
    expect(patched.highlight(code, { language: name }).value).toBe(expected);
    for (const language of [name, ...aliases]) {
      expect(resolveLanguageName(language)).toBe(name);
      expect(resolveLanguageName(language.toUpperCase())).toBe(name);
      expect(registry.highlight(code, { language }).value).toBe(expected);
    }
  });
});
