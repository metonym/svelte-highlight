import { LOADERS } from "./languages/loaders.js";

// Wraps an unknown name and any import() failure, such as a failed chunk fetch.
export class LanguageLoadError extends Error {
  /**
   * @param {string} name
   * @param {ErrorOptions} [options]
   */
  constructor(name, options) {
    super(`Unknown language: "${name}"`, options);
    this.name = "LanguageLoadError";
    this.language = name;
  }
}

/**
 * @param {import("./languages").LanguageName} name
 * @returns {Promise<import("./languages").LanguageType<string>>}
 */
export async function loadLanguage(name) {
  try {
    // Literal import() calls, since Bun doesn't split a template-literal one.
    const load = Object.hasOwn(LOADERS, name) ? LOADERS[name] : undefined;
    if (!load) throw new TypeError("Not a grammar");
    const module = await load();
    return module.default;
  } catch (cause) {
    throw new LanguageLoadError(name, { cause });
  }
}
