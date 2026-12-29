// @depends-on scripts/build-languages.ts scripts/custom-languages/*.js scripts/hljs-patches/*
import { CUSTOM_LANGUAGES } from "../scripts/build-languages.ts";
import { CLOSE, createRegistry, OPEN, registerAll } from "../src/engine.js";
import * as languages from "../src/languages/index.js";
import { SYNTAX_FORMS } from "./syntax-forms.ts";

const registry = createRegistry();
for (const language of Object.values(languages)) {
  registerAll(registry, language);
}

/** Whether `code.slice(start, end)` is exactly one span, of `scope` if given. */
function isSpan(
  language: string,
  code: string,
  start: number,
  end: number,
  scope?: string,
) {
  const open: { scope: string; start: number }[] = [];
  let position = 0;
  for (const event of registry.tokenize(code, language).events) {
    if (event.t === OPEN) {
      open.push({ scope: event.s, start: position });
    } else if (event.t === CLOSE) {
      const span = open.pop();
      if (
        span?.start === start &&
        position === end &&
        (!scope || span.scope === scope || span.scope.startsWith(`${scope}.`))
      ) {
        return true;
      }
    } else {
      position += event.v.length;
    }
  }
  return false;
}

function isStyled(language: string, form: string, scope: string) {
  const code = form.replace(/[«»]/g, "");
  const start = Math.max(form.indexOf("«"), 0);
  const end = form.includes("»") ? form.indexOf("»") - 1 : code.length;
  // Twice, so a form that never closes fails on its second copy.
  const next = code.length + 1;
  const twice = `${code}\n${code}`;
  return (
    isSpan(language, twice, start, end, scope) &&
    isSpan(language, twice, start + next, end + next, scope)
  );
}

test("every custom grammar has a row", () => {
  const missing = CUSTOM_LANGUAGES.filter(
    ({ name }) => Object.keys(SYNTAX_FORMS[name] ?? {}).length === 0,
  );
  expect(missing.map(({ name }) => name)).toEqual([]);
});

test.each(Object.keys(SYNTAX_FORMS))("%s", (language) => {
  const { words = [], ...scopes } = SYNTAX_FORMS[language] ?? {};
  const unstyled = words.filter(
    (word) => !isSpan(language, word, 0, word.length),
  );
  for (const [scope, forms] of Object.entries(scopes)) {
    for (const form of forms) {
      if (!isStyled(language, form, scope)) unstyled.push(`${scope}: ${form}`);
    }
  }
  expect(unstyled).toEqual([]);
});
