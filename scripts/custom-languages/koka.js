const KOKA_KEYWORDS = [
  "module",
  "tail",
  "import",
  "pub",
  "fun",
  "fn",
  "val",
  "var",
  "type",
  "struct",
  "effect|5",
  "alias",
  "con",
  "ctl|5",
  "final",
  "raw",
  "handler",
  "handle",
  "with",
  "mask",
  "override",
  "named",
  "match",
  "if",
  "then",
  "elif",
  "else",
  "return",
  "in",
  "forall",
  "exists",
  "some",
  "abstract",
  "extern",
  "inline",
  "noinline",
  "linear",
  "rec",
  "co",
  "open",
  "extend",
  "behind",
  "infix",
  "infixl",
  "infixr",
  "as",
  "is",
  "fip",
  "fbip",
  "hole",
];

const KOKA_LITERALS = "True False Nothing Just";

/** @param {import("highlight.js").HLJSApi} hljs */
function defineKoka(hljs) {
  const STRING = {
    className: "string",
    variants: [
      hljs.END_SAME_AS_BEGIN({ begin: /\br(#*)"/, end: /"(#*)/ }),
      { begin: /"/, end: /"/, contains: [hljs.BACKSLASH_ESCAPE] },
    ],
  };

  const CHAR = {
    className: "string",
    begin: /'(?:\\.|[^'\\])'/,
  };

  const EFFECT_TYPE = {
    className: "type",
    begin: /<[a-z][\w,\s]*>/,
    relevance: 0,
  };

  const OPTIONAL_PARAM = {
    className: "operator",
    begin: /\?/,
    relevance: 0,
  };

  return {
    name: "Koka",
    aliases: ["koka"],
    keywords: {
      keyword: KOKA_KEYWORDS,
      literal: KOKA_LITERALS,
    },
    contains: [
      hljs.C_LINE_COMMENT_MODE,
      hljs.COMMENT(/\/\*/, /\*\//, { contains: ["self"] }),
      STRING,
      CHAR,
      EFFECT_TYPE,
      OPTIONAL_PARAM,
      {
        className: "number",
        begin:
          /-?\b(?:0x[0-9a-fA-F_]+(?:\.[0-9a-fA-F_]+)?(?:[pP][+-]?\d+)?|0b[01_]+|0o[0-7_]+|\d[\d_]*(?:\.\d[\d_]*)?(?:[eE][+-]?\d+)?)\b/,
        relevance: 0,
      },
    ],
  };
}

/** @type {import("highlight.js").LanguageFn} */
function register(hljs) {
  return defineKoka(hljs);
}

export const koka = { name: "koka", register };
export default koka;
