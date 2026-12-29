const NEXTFLOW_KEYWORDS =
  "def|0 if|0 else|0 return|0 include|0 from|0 as|0 params|0 emit|0 publishDir|0 container|0 " +
  "cpus|0 memory|0 time|0 tag|0 label|0 errorStrategy|0 conda|0 cache|0 " +
  "storeDir|0 true|0 false|0 null|0";

const NEXTFLOW_BUILT_INS =
  "Channel|0 channel|0 fromPath|0 fromFilePairs|0 of|0 topic|0 map|0 " +
  "filter|0 collect|0 flatten|0 set|0 view|0";

/** @param {import("highlight.js").HLJSApi} hljs */
function defineNextflow(hljs) {
  const INTERPOLATION = {
    className: "subst",
    begin: /\$\{/,
    end: /\}/,
    relevance: 0,
  };

  const STRING = {
    className: "string",
    variants: [
      {
        begin: /'''/,
        end: /'''/,
      },
      {
        begin: /"""/,
        end: /"""/,
        contains: [hljs.BACKSLASH_ESCAPE, INTERPOLATION],
      },
      {
        begin: /'/,
        end: /'/,
        contains: [hljs.BACKSLASH_ESCAPE],
      },
      {
        begin: /"/,
        end: /"/,
        contains: [hljs.BACKSLASH_ESCAPE, INTERPOLATION],
      },
    ],
  };

  // Matches the `process Name {` structural anchor, not a bare `process`
  // identifier elsewhere (e.g. `def process = launch()`).
  const PROCESS_DECL = {
    begin: [/\bprocess\b/, /\s+/, /[A-Za-z_]\w*/],
    beginScope: { 1: "keyword", 3: "title.function" },
    relevance: 10,
  };

  // `workflow` is only the anchor when it opens a block, named or anonymous.
  const WORKFLOW_DECL = {
    begin: [/\bworkflow\b/, /\s*/, /[A-Za-z_]\w*/],
    beginScope: { 1: "keyword", 3: "title.function" },
    relevance: 10,
  };

  const WORKFLOW_MAIN = {
    className: "keyword",
    begin: /\bworkflow\b(?=\s*\{)/,
    relevance: 10,
  };

  const NUMBER = {
    className: "number",
    begin: /\b(?:0[xX][\da-fA-F]+|\d+(?:\.\d+)?)\b/,
    relevance: 0,
  };

  // The top-level `output { ... }` block that declares workflow outputs.
  const OUTPUT_BLOCK = {
    className: "keyword",
    begin: /\boutput\b(?=\s*\{)/,
    relevance: 0,
  };

  // `input:`/`output:`/etc. section openers -- relevance 0 since the words
  // themselves (input, output) are common outside Nextflow. `topic:` sits
  // beside `emit:` on a process output.
  const SECTION = {
    className: "keyword",
    begin:
      /\b(?:input|output|script|shell|exec|when|stub|take|main|emit|publish|topic|onComplete|onError)(?=\s*:)/,
    relevance: 0,
  };

  const PARAM_TYPE = {
    begin: [/:/, /\s*/, /[A-Z]\w*/],
    beginScope: { 3: "type" },
    relevance: 0,
  };

  const BRACES = {
    begin: /\{/,
    end: /\}/,
    contains: /** @type {(import("highlight.js").Mode | "self")[]} */ ([
      STRING,
      "self",
    ]),
    relevance: 0,
  };

  // The typed `params { name: Type = default }` block. Its own mode keeps
  // a parameter named `input` or `output` from reading as a section opener.
  const PARAMS_BLOCK = {
    begin: [/\bparams\b/, /\s*/, /\{/],
    beginScope: { 1: "keyword" },
    end: /\}/,
    keywords: { literal: "true false null" },
    contains: [
      hljs.C_LINE_COMMENT_MODE,
      hljs.C_BLOCK_COMMENT_MODE,
      STRING,
      PARAM_TYPE,
      NUMBER,
      BRACES,
    ],
  };

  const OPERATOR = {
    className: "operator",
    begin: /\?\.|\?:|\.\.<|\.\.|->|\|\||&&|\|/,
    relevance: 0,
  };

  return {
    name: "Nextflow",
    aliases: ["nf"],
    keywords: {
      keyword: NEXTFLOW_KEYWORDS,
      built_in: NEXTFLOW_BUILT_INS,
      literal: "true false null",
    },
    contains: [
      hljs.C_LINE_COMMENT_MODE,
      hljs.C_BLOCK_COMMENT_MODE,
      STRING,
      INTERPOLATION,
      PROCESS_DECL,
      WORKFLOW_MAIN,
      WORKFLOW_DECL,
      PARAMS_BLOCK,
      OUTPUT_BLOCK,
      SECTION,
      OPERATOR,
      NUMBER,
    ],
  };
}

/** @type {import("highlight.js").LanguageFn} */
function register(hljs) {
  return defineNextflow(hljs);
}

export const nextflow = { name: "nextflow", register };
export default nextflow;
