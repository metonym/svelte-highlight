import type { LanguageFn } from "highlight.js";
import hljsFactory from "highlight.js/lib/core";
import { createRegistry } from "../src/engine.js";
import type { LanguageType } from "../src/languages";

/**
 * Returns a function that highlights code with the engine and expects the
 * same HTML from highlight.js running `hljsRegister`.
 */
export function matchesHljs(
  hljsRegister: LanguageFn,
  { name: language, register }: LanguageType<string>,
) {
  const hljs = hljsFactory.newInstance();
  hljs.registerLanguage(language, hljsRegister);
  const registry = createRegistry();
  registry.register(register);

  return (code: string) => {
    const actual = registry.highlight(code, { language }).value;
    expect(actual).toEqual(hljs.highlight(code, { language }).value);
    return actual;
  };
}
