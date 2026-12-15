import { createRegistry, registerAll } from "../src/engine.js";
import dockerfile from "../src/languages/dockerfile";
import erb from "../src/languages/erb";
import shell from "../src/languages/shell";

test.each([
  ["shell", shell, "$ ls -la", "language-bash"],
  ["dockerfile", dockerfile, "RUN echo $HOME", "language-bash"],
  ["erb", erb, "<p><%= @user.name %></p>", "language-ruby"],
])(
  "%s registers the grammars its Requires: header names",
  (name, grammar, code, embedded) => {
    const registry = createRegistry();
    registerAll(registry, grammar);
    expect(registry.highlight(code, { language: name }).value).toContain(
      embedded,
    );
  },
);
