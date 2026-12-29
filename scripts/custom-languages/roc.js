const ROC_KEYWORDS = [
  "app",
  "module",
  "platform",
  "package",
  "import",
  "expose",
  "exposes",
  "imports",
  "provides",
  "to",
  "if",
  "then",
  "else",
  "when",
  "is",
  "as",
  "return",
  "try",
  "where",
  "implements",
  "crash",
  "and",
  "or",
  "match",
  "for",
  "in",
  "while",
  "break",
  "var",
];

const ROC_BUILT_INS = "dbg expect";

/** @param {import("highlight.js").HLJSApi} hljs */
function defineRoc(hljs) {
  /** @type {import("highlight.js").Mode} */
  const INTERPOLATION = {
    className: "subst",
    variants: [
      { begin: /\$\(/, end: /\)/, contains: ["self"] },
      { begin: /\$\{/, end: /\}/, contains: ["self"] },
    ],
  };

  /** @type {import("highlight.js").Mode} */
  const STRING = {
    className: "string",
    variants: [
      { begin: /'(?:\\(?:u\([\da-fA-F]+\)|.)|[^'\\\n])'/ },
      { begin: /"""/, end: /"""/ },
      {
        begin: /"/,
        end: /"/,
        contains: [hljs.BACKSLASH_ESCAPE, INTERPOLATION],
      },
    ],
  };

  const COMMENT = {
    className: "comment",
    variants: [
      { begin: /##/, end: /$/ },
      { begin: /#/, end: /$/ },
    ],
  };

  const APP_HEADER = {
    className: "meta",
    begin: /\bapp\s*\[[^\]]*\]/,
    relevance: 10,
  };

  const TAG = {
    className: "title.class",
    begin: /\b[A-Z]\w*/,
    relevance: 0,
  };

  const EFFECTFUL = {
    className: "title.function",
    begin: /[A-Za-z_][\w]*!/,
    relevance: 0,
  };

  const NUMBER = {
    className: "number",
    begin:
      /\b(?:0x[0-9a-fA-F_]+|0b[01_]+|0o[0-7_]+|\d[\d_]*(?:\.[\d_]+)?(?:[eE][+-]?\d+)?)(?:[iu](?:8|16|32|64|128)|f32|f64|dec)?\b/,
    relevance: 0,
  };

  const OPERATOR = {
    className: "operator",
    begin: /<-|->|\|>|=>|\?\?|\?/,
    relevance: 0,
  };

  return {
    name: "Roc",
    aliases: ["roc"],
    keywords: {
      keyword: ROC_KEYWORDS,
      built_in: ROC_BUILT_INS,
    },
    contains: [COMMENT, APP_HEADER, STRING, EFFECTFUL, TAG, OPERATOR, NUMBER],
  };
}

/** @type {import("highlight.js").LanguageFn} */
function register(hljs) {
  return defineRoc(hljs);
}

export const roc = { name: "roc", register };
export default roc;
