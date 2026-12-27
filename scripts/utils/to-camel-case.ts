import { DASH_OR_PERIOD, STARTS_WITH_DIGIT } from "./regexes.ts";

/** "one-two.three" -> "oneTwoThree" */
export const toCamelCase = (str: string) =>
  str
    .split(DASH_OR_PERIOD)
    .map((fragment, index) => {
      if (index === 0) return fragment;
      return [fragment.slice(0, 1).toUpperCase(), fragment.slice(1)].join("");
    })
    .join("");

/** camelCase, prefixed with `_` when it can't be a bare identifier (`1c`, `default`). */
export function toModuleName(name: string) {
  const moduleName = toCamelCase(name);
  return STARTS_WITH_DIGIT.test(moduleName) || moduleName === "default"
    ? `_${moduleName}`
    : moduleName;
}
