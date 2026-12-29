/**
 * hljs grammar to engine IR. Walks hljs's compiled (already desugared) mode
 * tree into JSON; callbacks recognized by fingerprint become IR flags, the
 * rest become warnings.
 */

/**
 * @typedef {import("./engine.d.ts").GrammarIR} GrammarIR
 * @typedef {import("./engine.d.ts").GrammarState} GrammarState
 */

/** @param {RegExp | string | null | undefined} re */
function source(re) {
  if (!re) return null;
  if (typeof re === "string") return re;
  return re.source;
}

const FLAGS = /** @type {const} */ ([
  "endsWithParent",
  "endsParent",
  "skip",
  "excludeBegin",
  "excludeEnd",
  "returnBegin",
  "returnEnd",
]);

/**
 * @typedef {{ ir: GrammarIR, warnings: string[] }} ConvertResult
 */

const SET_MEMBERSHIP_GUARD_RE = /(\w+)\.has\(match\[0\]\)/;
const DIGIT_BEFORE_RE = /charBeforeMatch >= ["']0["']/;
const LINE_BEFORE_REF_RE = /(\w+)\.test\(before\)/;
const LINE_BEFORE_WINDOW_RE = /match\.index - (\d+)\)/;
const REGEX_LITERAL_RE = /\/.+\/[a-z]*/;
const RUN_LIMIT_MAX_RE = /T = (\d+) - \(match\[0\]\.length - 1\)/;
const RUN_LIMIT_CHARS_RE =
  /new RegExp\("\^(\[(?:\\.|[^\]\\])*\])\{" \+ T \+ "\}\$"\)/;

/**
 * Extracts an `on:begin` Set-membership guard (e.g. mathematica's
 * `SYSTEM_SYMBOLS_SET.has(match[0])`) into a word list. The array literal
 * isn't visible in the callback's `toString()`, so this greps the grammar's
 * raw source (trusted hljs source, not user input).
 * @param {string} onBegin
 * @param {string | undefined} grammarSource
 * @returns {string[] | null}
 */
function extractBeginWordSet(onBegin, grammarSource) {
  if (!grammarSource) return null;
  const setRef = onBegin.match(SET_MEMBERSHIP_GUARD_RE);
  if (!setRef) return null;
  const setDecl = grammarSource.match(
    new RegExp(`${setRef[1]}\\s*=\\s*new Set\\(\\s*(\\w+)\\s*\\)`),
  );
  if (!setDecl) return null;
  const arrayDecl = grammarSource.match(
    new RegExp(`${setDecl[1]}\\s*=\\s*(\\[[^\\]]*\\])`),
  );
  if (!arrayDecl) return null;
  try {
    const words = new Function(`return (${arrayDecl[1]});`)();
    if (Array.isArray(words) && words.every((w) => typeof w === "string")) {
      return words;
    }
  } catch {
    // not a plain literal
  }
  return null;
}

/**
 * Evaluates a `const NAME = <literal>` from the grammar's raw source
 * (trusted hljs source, not user input).
 * @param {string | undefined} grammarSource
 * @param {string} name
 * @param {RegExp} literalRe matches the literal right after `NAME = `
 * @returns {unknown}
 */
function extractLiteral(grammarSource, name, literalRe) {
  if (!grammarSource) return undefined;
  const decl = grammarSource.match(
    new RegExp(`\\b${name}\\s*=\\s*(${literalRe.source})\\s*;`),
  );
  if (!decl) return undefined;
  try {
    return new Function(`return (${decl[1]});`)();
  } catch {
    return undefined;
  }
}

/**
 * yaml's anchor/alias guard: the text before the match on its line, at
 * most `window` characters back, has to match a pattern.
 * @param {string} onBegin
 * @param {string | undefined} grammarSource
 * @returns {{ pattern: string, window: number } | null}
 */
function extractLineBefore(onBegin, grammarSource) {
  const ref = onBegin.match(LINE_BEFORE_REF_RE);
  const window = onBegin.match(LINE_BEFORE_WINDOW_RE);
  if (!ref?.[1] || !window || !onBegin.includes("lastIndexOf(")) return null;
  const re = extractLiteral(grammarSource, ref[1], REGEX_LITERAL_RE);
  if (!(re instanceof RegExp) || re.flags !== "") return null;
  return { pattern: re.source, window: Number(window[1]) };
}

/**
 * yaml's implicit-key limit: the run of key characters ending at the
 * match, counting the match itself, fits in `max`. The published build
 * inlines both constants into the callback.
 * @param {string} onBegin
 * @returns {{ chars: string, max: number } | null}
 */
function extractRunLimit(onBegin) {
  const max = onBegin.match(RUN_LIMIT_MAX_RE);
  const chars = onBegin.match(RUN_LIMIT_CHARS_RE);
  if (!max || !chars?.[1]) return null;
  try {
    return { chars: JSON.parse(`"${chars[1]}"`), max: Number(max[1]) };
  } catch {
    return null;
  }
}

/**
 * Guards on the character before the match, as a `lineBefore`: bash
 * comments follow whitespace, ini numbers don't continue a bare token.
 */
const CHAR_BEFORE_GUARDS = /** @type {const} */ ([
  ["/\\s/.test(charBeforeMatch)", { pattern: "^$|\\s$", window: 1 }],
  ["/[\\w.]/.test(charBeforeMatch)", { pattern: "^$|[^\\w.]$", window: 1 }],
]);

/** Which probe inputs each markdown link variant accepts. */
const LINK_KINDS = /** @type {const} */ ({
  1000: "reference",
  "0100": "absolute",
  "0010": "relative",
  "0111": "any",
});
const LINK_PROBES = ["[a][b]", "[a](http://x)", "[a](./x)", "[](x)"];

/**
 * markdown's link variants share one `scanLinks` callback that closes over
 * `kind`, which `toString()` can't show. Run it on inputs that tell the
 * kinds apart instead.
 * @param {(match: any, response: any) => void} onBegin
 * @returns {GrammarState["linkGuard"] | null}
 */
function probeLinkKind(onBegin) {
  let key = "";
  for (const input of LINK_PROBES) {
    let ignored = false;
    const match = Object.assign(["["], { index: 0, input });
    try {
      onBegin(match, { data: {}, ignoreMatch: () => (ignored = true) });
    } catch {
      return null;
    }
    key += ignored ? "0" : "1";
  }
  return LINK_KINDS[/** @type {keyof typeof LINK_KINDS} */ (key)] ?? null;
}

/**
 * @param {unknown} hljs instance with the grammar (and its sublanguages) registered
 * @param {string} name
 * @param {string} [grammarSource] raw source of the grammar's file
 * @returns {ConvertResult}
 */
export function convertLanguage(hljs, name, grammarSource) {
  // hljs's compiled mode type is not exported; read fields loosely.
  const hl = /** @type {any} */ (hljs);
  // Forces compilation; the registered object becomes the compiled tree.
  hl.highlight("", { language: name });
  const language = hl.getLanguage(name);
  if (!language) throw new Error(`Language not registered: "${name}"`);

  const warnings = new Set();
  const stateIndex = new Map();
  /** @type {GrammarState[]} */
  const states = [];

  /** @param {string | null | undefined} scope */
  const aliasScope = (scope) =>
    (scope && language.classNameAliases?.[scope]) || scope;

  /** @param {any} compiledScope */
  const convertCaptures = (compiledScope) => {
    /** @type {Record<string, string | null>} */
    const out = {};
    for (const key of Object.keys(compiledScope._emit)) {
      out[key] = compiledScope[key] ? aliasScope(compiledScope[key]) : null;
    }
    return out;
  };

  /**
   * @param {any} mode
   * @param {GrammarState} state
   */
  const recognizeCallbacks = (mode, state) => {
    const onBegin = mode["on:begin"] ? mode["on:begin"].toString() : "";
    const beforeBegin = mode.__beforeBegin ? mode.__beforeBegin.toString() : "";
    const onEnd = mode["on:end"] ? mode["on:end"].toString() : "";

    if (onBegin) {
      if (onBegin.includes("_beginMatch = m[1]")) {
        state.endSameAsBegin = true; // hljs END_SAME_AS_BEGIN (heredocs)
      } else if (onBegin.includes(".index !== 0")) {
        state.onlyAtInputStart = true; // hljs SHEBANG guard
      } else if (onBegin.includes("hasClosingTag(")) {
        state.xmlTagGuard = true; // JSX opening tag vs generic/comparison
      } else if (DIGIT_BEFORE_RE.test(onBegin)) {
        state.letterBoundaryGuard = true; // hljs gcode LETTER_BOUNDARY_CALLBACK
      } else if (onBegin.includes("_beginLen = m[1].length")) {
        state.endAtLeastBegin = true; // markdown fences (CommonMark 4.5)
      } else {
        const wordSet = extractBeginWordSet(onBegin, grammarSource);
        const lineBefore = wordSet
          ? null
          : (extractLineBefore(onBegin, grammarSource) ??
            CHAR_BEFORE_GUARDS.find(([test]) => onBegin.includes(test))?.[1]);
        const runLimit =
          wordSet || lineBefore ? null : extractRunLimit(onBegin);
        const linkGuard =
          wordSet || lineBefore || runLimit || !onBegin.includes("scanLinks(")
            ? null
            : probeLinkKind(mode["on:begin"]);
        if (wordSet) {
          state.beginWordSet = wordSet;
        } else if (lineBefore) {
          state.lineBefore = { ...lineBefore };
          if (onBegin.includes("/^\\.\\d$/.test(nextTwo)")) {
            // ini: not the start of a dotted token like `1.2.3`
            state.begin = `(?:${state.begin})(?![\\d_]|\\.\\d)`;
          }
        } else if (runLimit) {
          state.runLimit = runLimit;
        } else if (linkGuard) {
          state.linkGuard = linkGuard;
        } else {
          warnings.add(
            `on:begin not convertible (scope: ${mode.scope ?? "<none>"}, begin: ${source(mode.begin)})`,
          );
          // Dropped guard now matches unconditionally; zero relevance so
          // auto-detection isn't skewed.
          state.relevance = 0;
        }
      }
    }
    if (beforeBegin) {
      if (beforeBegin.includes('"."')) {
        state.notAfterDot = true; // hljs beginKeywords dot-guard
      } else {
        warnings.add(
          `__beforeBegin not convertible: ${beforeBegin.slice(0, 60)}`,
        );
        state.relevance = 0;
      }
    }
    const endGuardKnown =
      (state.endSameAsBegin && onEnd.includes("_beginMatch !== m[1]")) ||
      (state.endAtLeastBegin &&
        onEnd.includes("m[1].length < resp.data._beginLen"));
    if (onEnd && !endGuardKnown) {
      warnings.add(
        `on:end not convertible (scope: ${mode.scope ?? "<none>"}, end: ${source(mode.end)})`,
      );
      state.relevance = 0;
    }
  };

  /**
   * @param {any} mode
   * @returns {number}
   */
  function visit(mode) {
    const seen = stateIndex.get(mode);
    if (seen !== undefined) return seen;
    const idx = states.length;
    stateIndex.set(mode, idx);
    states.push(/** @type {GrammarState} */ (/** @type {unknown} */ (null))); // reserve slot; contains may cycle back here

    /** @type {GrammarState} */
    const state = { relevance: mode.relevance ?? 1, rules: [] };
    if (typeof mode.scope === "string") state.scope = aliasScope(mode.scope);
    if (mode.begin != null && mode !== language) {
      const begin = source(mode.begin);
      if (begin != null) state.begin = begin;
    }
    if (mode.end != null) {
      const end = source(mode.end);
      if (end != null) state.end = end;
    }
    for (const flag of FLAGS) {
      if (mode[flag]) state[flag] = true;
    }
    if (mode.subLanguage != null) state.subLanguage = mode.subLanguage;
    if (mode.illegal) {
      const illegal = source(mode.illegal);
      if (illegal != null) state.illegal = illegal;
    }

    if (mode.keywords && typeof mode.keywords === "object") {
      state.keywords = {};
      for (const word of Object.keys(mode.keywords)) {
        const [kind, relevance] = mode.keywords[word];
        state.keywords[word] = [
          /** @type {string} */ (aliasScope(kind)),
          relevance,
        ];
      }
      if (mode.keywordPatternRe) {
        state.keywordPattern = mode.keywordPatternRe.source;
      }
    }

    if (mode.beginScope) {
      if (mode.beginScope._wrap) {
        state.wrapScope = /** @type {string} */ (
          aliasScope(mode.beginScope._wrap)
        );
      } else if (mode.beginScope._multi) {
        state.captureScopes = convertCaptures(mode.beginScope);
      }
    }
    if (mode.endScope) {
      if (mode.endScope._wrap) {
        state.endWrapScope = /** @type {string} */ (
          aliasScope(mode.endScope._wrap)
        );
      } else if (mode.endScope._multi) {
        state.endCaptureScopes = convertCaptures(mode.endScope);
      }
    }

    recognizeCallbacks(mode, state);

    state.rules = (mode.contains || []).map(visit);
    if (mode.starts) state.starts = visit(mode.starts);

    states[idx] = state;
    return idx;
  }

  visit(language);

  /** @type {GrammarIR} */
  const ir = {
    name: name.toLowerCase(),
    caseInsensitive: !!language.case_insensitive,
    unicode: !!language.unicodeRegex,
    disableAutodetect: !!language.disableAutodetect,
    states,
  };
  if (language.aliases) ir.aliases = [...language.aliases];
  if (language.supersetOf) ir.supersetOf = language.supersetOf;
  return { ir, warnings: [...warnings] };
}
