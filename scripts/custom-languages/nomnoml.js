const NOMNOML_CLASSIFIERS =
  "actor database abstract frame package start end state choice input sender receiver transceiver usecase note label hidden reference table instance";

/** @type {import("highlight.js").LanguageFn} */
function register(hljs) {
  const DIRECTIVE = {
    className: "meta",
    begin: /#[A-Za-z][\w-]*:/,
    end: /$/,
    relevance: 0,
  };

  const CLASSIFIER = {
    className: "type",
    begin: new RegExp(`<(?:${NOMNOML_CLASSIFIERS.split(" ").join("|")})>`),
    relevance: 0,
  };

  // Longer arrows before their prefixes: `-->` before `--`, `<--` before `<-`.
  const ARROW = {
    className: "operator",
    begin: /<->|<:--|--:>|<:-|-->|<--|-:>|\+->|o->|->|<-|--/,
    relevance: 0,
  };

  const BRACKET = {
    className: "punctuation",
    begin: /[[\]|]/,
    relevance: 0,
  };

  return {
    name: "Nomnoml",
    // `[A]->[B]` is generic enough to appear in prose and other languages.
    disableAutodetect: true,
    contains: [
      hljs.COMMENT(/^\s*\/\//, /$/),
      DIRECTIVE,
      CLASSIFIER,
      ARROW,
      BRACKET,
    ],
  };
}

export const nomnoml = { name: "nomnoml", register };
export default nomnoml;
