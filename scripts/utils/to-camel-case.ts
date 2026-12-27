import { STARTS_WITH_DIGIT } from "./regexes.ts";

/** "one-two" -> "oneTwo", "foo-" -> "foo" */
export const toCamelCase = (str: string) =>
  str.replace(/-+(.?)/g, (_, next: string) => next.toUpperCase());

/** camelCase, prefixed with `_` when it can't be a bare identifier (`1c`, `default`). */
export function toModuleName(name: string) {
  const moduleName = toCamelCase(name);
  return STARTS_WITH_DIGIT.test(moduleName) || moduleName === "default"
    ? `_${moduleName}`
    : moduleName;
}
