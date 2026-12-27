// An unbalanced regex source throws when the engine compiles the grammar.
/** @type {import("svelte-highlight/languages").LanguageType<string>} */
export const broken = {
  name: "broken-grammar",
  register: {
    name: "broken-grammar",
    caseInsensitive: false,
    unicode: false,
    disableAutodetect: false,
    states: [
      { relevance: 1, rules: [1] },
      { relevance: 1, rules: [], scope: "broken", begin: "(" },
    ],
  },
};
