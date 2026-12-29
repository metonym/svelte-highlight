// @depends-on scripts/build-languages.ts scripts/custom-languages/*.js scripts/hljs-patches/* src/convert-language.js
import hljsCore from "highlight.js/lib/core";
import { CUSTOM_LANGUAGES, HLJS_PATCHES } from "../scripts/build-languages.ts";
import {
  createRegistry,
  registerAll,
  renderHtml,
  toRanges,
} from "../src/engine.js";
import * as languages from "../src/languages/index.js";
import { CUSTOM_SNIPPETS } from "./differential-corpus.ts";

const all = Object.values(languages);
const registry = createRegistry();
for (const language of all) registerAll(registry, language);

const customNames = new Set<string>(CUSTOM_LANGUAGES.map(({ name }) => name));
const custom = all.filter(({ name }) => customNames.has(name));

type GrammarIR = (typeof all)[number]["register"];

/** Each state's keywords, as word to scope. */
function keywordTables({ states, keywordTables = [] }: GrammarIR) {
  return states.flatMap(({ keywords, keywordPattern = "\\w+" }) => {
    if (keywords === undefined) return [];
    const words =
      typeof keywords === "number"
        ? (keywordTables[keywords] ?? []).flatMap(([scope, , list]) =>
            list.split(" ").map((word) => [word, scope] as const),
          )
        : Object.entries(keywords).map(
            ([word, [scope]]) => [word, scope] as const,
          );
    return [{ keywordPattern, words }];
  });
}

const rangesOf = (code: string, language: string) =>
  toRanges(registry.tokenize(code, language).events);

describe("custom grammars", () => {
  // Embedded stock highlight.js grammars bring these in.
  const STOCK_KEYWORDS = new Set(["end-exec"]);

  test.each(custom.map(({ name, register }) => [name, register] as const))(
    "%s: every keyword can match",
    (_name, register) => {
      const flags = `${register.caseInsensitive ? "i" : ""}${register.unicode ? "u" : ""}`;
      const dead = keywordTables(register).flatMap(
        ({ keywordPattern, words }) => {
          const pattern = new RegExp(keywordPattern, flags);
          return words
            .map(([word]) => word)
            .filter((word) => pattern.exec(word)?.[0] !== word);
        },
      );
      expect(dead.filter((word) => !STOCK_KEYWORDS.has(word))).toEqual([]);
    },
  );

  // Themes, palettes and css-highlights look scopes up by these names.
  // https://highlightjs.readthedocs.io/en/latest/css-classes-reference.html
  // Except `mark`, djot's `{=highlight=}`, which no theme has a color for.
  const SCOPES = new Set(
    (
      "keyword built_in type literal number operator punctuation property regexp " +
      "string char.escape subst symbol class function variable variable.language " +
      "variable.constant title title.class title.class.inherited title.function " +
      "title.function.invoke params comment doctag meta meta.prompt section tag " +
      "name attr attribute bullet code emphasis strong formula link quote " +
      "selector-tag selector-id selector-class selector-attr selector-pseudo " +
      "template-tag template-variable addition deletion mark"
    ).split(" "),
  );

  test.each(custom.map(({ name, register }) => [name, register] as const))(
    "%s: every scope is one that themes style",
    (_name, register) => {
      const scopes = [
        ...keywordTables(register).flatMap(({ words }) =>
          words.map(([, scope]) => scope),
        ),
        ...register.states.flatMap((state) => [
          state.scope,
          state.wrapScope,
          state.endWrapScope,
          ...Object.values(state.captureScopes ?? {}),
          ...Object.values(state.endCaptureScopes ?? {}),
        ]),
      ];
      const unknown = scopes.filter(
        (scope) => scope && !scope.startsWith("_") && !SCOPES.has(scope),
      );
      expect([...new Set(unknown)]).toEqual([]);
    },
  );

  // `x` separates a type's dimensions: `tensor<4x8xf32>`.
  test.each(custom.filter(({ name }) => name !== "mlir").map((l) => l.name))(
    "%s: no token stops inside a word",
    (language) => {
      const split: string[] = [];
      const code = CUSTOM_SNIPPETS[language] ?? "";
      const ranges = rangesOf(code, language);
      const styled = new Set(ranges.map(({ start }) => start));
      for (const { start, end, scope } of ranges) {
        if (!/^(?:number|keyword|built_in|literal|type)$/.test(scope)) continue;
        if (/^\w\w$/.test(code.slice(end - 1, end + 1)) && !styled.has(end)) {
          split.push(`${code.slice(start, end)}|${code.slice(end, end + 5)}`);
        }
      }
      expect(split).toEqual([]);
    },
  );

  // Their first lines or sections only mean something once per file.
  const ONCE_PER_FILE = new Set(["dtrace", "lex", "markdoc", "mdx", "yacc"]);

  test.each(
    Object.entries(CUSTOM_SNIPPETS).filter(
      ([name]) => !ONCE_PER_FILE.has(name),
    ),
  )("%s: a sample leaves no state behind", (language, code) => {
    const offset = code.length + 2;
    const tokens = (source: string, from: number) =>
      rangesOf(source, language)
        .filter(({ end }) => end > from)
        .map(({ start, end, scope }) => ({
          scope,
          text: source.slice(Math.max(start, from), end),
        }));
    expect(tokens(`${code}\n\n${code}`, offset)).toEqual(tokens(code, 0));
  });
});

/**
 * `differential.test.ts` compares hand-picked samples. This compares every
 * grammar on the same lines, so a highlight.js upgrade can't change one that
 * has no sample.
 */
describe("every grammar matches highlight.js", async () => {
  const PROBES = [
    "# a # b",
    "// a // b",
    "/* a /* b */ c */",
    "-- a",
    "; a",
    "% a",
    "(* a *)",
    "{- a -}",
    "<!-- a -->",
    "x = 1 # a",
    "x = 1 // a",
    "'a' \"b\" `c`",
    "0xFF 0b10 1_000 1.5e-3 42u8 10n 5s 1.2.3",
    "$a @b #c :d &e *f %g ~h !i",
    "if (a < b && c > d) { return [e, f]; }",
    "foo.bar(baz, 1) -> x => y |> z ?? w",
    "a: b",
    "- a",
    "[a](b) [a][b] ![a](b)",
    '<a href="b">c</a>',
    "class Foo extends Bar { def foo(a: b) }",
    "${a} #{b} {{c}} <%= d %> @{e}",
    "/a+b/gi",
    "```js\nx\n```",
    "<<EOF\na\nEOF",
  ].map((line) => `${line}\n${line}`);

  // highlight.js skips a zero-width match at the start of the input, so it
  // doesn't style nix's first attribute. The engine does. The other is an
  // unterminated `js after an xml-like tag, which no real source contains.
  const REVIEWED = new Set(["nix", "livescript"]);

  const hljs = hljsCore.newInstance();
  const stock = all.filter(({ name }) => !customNames.has(name));
  const modules = await Promise.all(
    [
      ...stock.map(({ name }) => `highlight.js/lib/languages/${name}`),
      ...[...CUSTOM_LANGUAGES, ...HLJS_PATCHES].map(({ path }) => path),
    ].map((path) => import(path)),
  );
  for (const [i, { default: grammar }] of modules.entries()) {
    const builtIn = stock[i]?.name;
    hljs.registerLanguage(
      builtIn ?? grammar.name,
      builtIn ? grammar : grammar.register,
    );
  }

  test.each(all.map(({ name }) => name).filter((name) => !REVIEWED.has(name)))(
    "%s",
    (language) => {
      for (const code of PROBES) {
        const { events } = registry.tokenize(code, language);
        const { value } = hljs.highlight(code, {
          language,
          ignoreIllegals: true,
        });
        expect(renderHtml(events)).toBe(value);
      }
    },
  );
});
