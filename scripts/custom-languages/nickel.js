const NICKEL_KEYWORDS =
  "let in if then else fun match import default doc optional priority force not_exported rec forall not";

const NICKEL_TYPES = "Number String Bool Array Dyn";

const NICKEL_LITERALS = "true false null";

/** @type {import("highlight.js").LanguageFn} */
function register(hljs) {
  const NUMBER = {
    className: "number",
    begin:
      /\b(?:0x[\da-fA-F]+|0b[01]+|0o[0-7]+|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)\b/,
    relevance: 0,
  };

  // Balances a bare `{...}` record literal nested inside an interpolation,
  // e.g. `%{ {name = "Bob"}.name }`. Without this, INTERPOLATION's own
  // `end: /\}/` would match the record literal's closing brace instead of
  // the interpolation's.
  const NESTED_BRACES = {
    begin: /\{/,
    end: /\}/,
    contains: /** @type {(import("highlight.js").Mode | "self")[]} */ ([
      "self",
    ]),
  };

  const INTERPOLATION = {
    className: "subst",
    begin: /%\{/,
    end: /\}/,
    keywords: { keyword: NICKEL_KEYWORDS, literal: NICKEL_LITERALS },
    contains: /** @type {(import("highlight.js").Mode | "self")[]} */ ([
      NESTED_BRACES,
      "self",
    ]),
  };

  const STRING = {
    className: "string",
    variants: [
      { begin: /m%%%"/, end: /"%%%/, contains: [INTERPOLATION] },
      { begin: /m%%"/, end: /"%%/, contains: [INTERPOLATION] },
      { begin: /m%"/, end: /"%/, contains: [INTERPOLATION] },
      {
        begin: /"/,
        end: /"/,
        contains: [hljs.BACKSLASH_ESCAPE, INTERPOLATION],
      },
    ],
  };

  const ENUM_TAG = {
    className: "symbol",
    begin: /'[A-Za-z_]\w*/,
    relevance: 0,
  };

  const META = {
    className: "meta",
    begin: /\b(?:std|builtin)\b/,
    relevance: 0,
  };

  // The `=` must not start `==` or `=>`, or every `fun p =>` parameter and
  // `match` arm pattern would become a field. The excluded words stay with the
  // keyword table (`| default = "web"`, `port : Number = 8080`); the `\b` keeps
  // them from matching one character in (`d` + `efault`).
  const RECORD_FIELD = {
    begin: [
      /\b(?!(?:default|doc|optional|priority|force|not_exported|Number|String|Bool|Array|Dyn)\b)[A-Za-z_][\w-]*/,
      /\s*/,
      /=(?![=>])/,
    ],
    beginScope: { 1: "attr", 3: "operator" },
    relevance: 0,
  };

  // `let x = ...` looks like a record field; a match from `let` starts before
  // RECORD_FIELD's, so the name is styled as a binding. `rec` is a keyword, and
  // its `\b` keeps `let recurse = ...` whole.
  const LET_BINDING = {
    begin: [/\blet\b/, /\s+/, /(?:rec\b)?/, /\s*/, /[A-Za-z_][\w-]*/],
    beginScope: { 1: "keyword", 3: "keyword", 5: "variable" },
    relevance: 0,
  };

  return {
    name: "Nickel",
    aliases: ["nickel", "ncl"],
    keywords: {
      keyword: NICKEL_KEYWORDS,
      type: NICKEL_TYPES,
      literal: NICKEL_LITERALS,
    },
    contains: [
      hljs.HASH_COMMENT_MODE,
      LET_BINDING,
      RECORD_FIELD,
      STRING,
      ENUM_TAG,
      META,
      NUMBER,
    ],
  };
}

export const nickel = { name: "nickel", register };
export default nickel;
