const words = (list: string) => list.split(" ");

/**
 * The syntax each grammar has to know, taken from the language's reference.
 * `syntax-forms.test.ts` requires a row for every custom grammar.
 *
 * Under a scope, each form is one span of that scope. `«»` marks the span
 * when the form needs context around it. `words` are keywords that render
 * with some scope on a line of their own.
 */
export const SYNTAX_FORMS: Record<string, Record<string, string[]>> = {
  abap: {
    words: words("DATA TYPE IF ELSE ENDIF LOOP ENDLOOP METHOD ENDMETHOD CLASS"),
    comment: ["* full line", 'x = 1. «" inline»'],
    string: ["'a'", "`a`"],
    number: ["42"],
  },
  agda: {
    words: words(
      "module where open import data record field let in with rewrite postulate primitive mutual abstract private instance opaque unfolding",
    ),
    comment: ["-- a", "{- a {- b -} c -}"],
    string: ['"a\\"b"'],
    number: ["42", "0xFF"],
  },
  alloy: {
    words: words(
      "sig abstract extends fact pred fun assert check run open module all some no one lone always eventually until",
    ),
    comment: ["// a", "-- a", "/* a */"],
    number: ["42"],
  },
  angular: { comment: ["<!-- a -->"], string: ['<a href=«"b"»>'] },
  antlr: {
    words: words(
      "grammar lexer parser fragment options import returns locals throws mode",
    ),
    comment: ["// a", "/* a */"],
    string: ["a : «'b'» ;"],
  },
  apex: {
    words: words(
      "class interface trigger public private global virtual override insert update upsert delete undelete switch when",
    ),
    comment: ["// a", "/* a */"],
    string: ["'a'"],
    number: ["42", "42L", "1.5"],
  },
  assemblyscript: {
    words: words(
      "function let const class export import isize usize i8 i16 i32 i64 u8 u16 u32 u64 f32 f64 v128",
    ),
    comment: ["// a", "/* a */"],
    string: ["'a'", '"a"'],
    number: ["0xFF", "0b1010", "0o17", "1_000", "1.5e-3"],
  },
  astro: { comment: ["<!-- a -->"], string: ['<a href=«"b"»>'] },
  asymptote: {
    words: words(
      "import access unravel struct typedef new if else while for do return break continue operator",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"', "'a'"],
    number: ["42", "1.5", "1.5e-3"],
  },
  baml: {
    words: words(
      "function class enum client generator test template_string retry_policy",
    ),
    comment: ["// a"],
    string: ['"a"', '#"a"#'],
    number: ["42", "1.5"],
  },
  bash: {
    words: words(
      "if then else elif fi for while until in do done case esac function select time",
    ),
    comment: ["# a"],
    string: ['"a"', "'a'"],
  },
  bend: {
    words: words(
      "def type object match case if else elif return fold bend when fork switch with use",
    ),
    comment: ["# a", "#{ a\nb #}"],
    string: ['"a"'],
    number: ["42", "0xFF", "0b1010", "1.5"],
  },
  bibtex: {
    comment: ["% a"],
    string: ['@article{a, b = «"c"»}'],
    number: ["@article{a, year = «2020»}"],
    title: ["@article{«key2020»,"],
  },
  bicep: {
    words: words(
      "param var resource module output targetScope if for existing import type func metadata using extension export assert from as with",
    ),
    comment: ["// a", "/* a */"],
    string: ["'a'", "'''a'''"],
    number: ["42"],
    title: ["param «foo» string", "var «foo» = 1", "module «foo» 'x' = {"],
  },
  bitbake: {
    words: words(
      "inherit require include export addtask deltask addhandler EXPORT_FUNCTIONS inherit_defer",
    ),
    comment: ["# a"],
    string: ['A = «"b"»', "A = «'b'»"],
  },
  blade: { comment: ["{{-- a --}}", "<!-- a -->"], string: ['<a href=«"b"»>'] },
  blockdiag: {
    words: words("blockdiag"),
    comment: ["// a", "/* a */", "# a"],
    string: ['"a"'],
  },
  blueprint: {
    words: words(
      "using template bind sync-create bidirectional inverted null true false",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"', "'a'"],
    number: ["42", "1.5"],
  },
  bpftrace: {
    words: words("if else while for return unroll break continue"),
    comment: ["// a", "/* a */"],
    string: ['"a"'],
    number: ["42", "0xff", "1e6", "100ms", "5s"],
  },
  bqn: {
    comment: ["# a"],
    string: ['"a"', "'a'"],
    number: ["42", "1.5", "¯5", "1e3"],
    literal: ["π", "∞"],
  },
  bsv: {
    words: words(
      "module endmodule rule endrule method endmethod interface endinterface package endpackage typedef deriving let if else case endcase",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"'],
    number: ["42", "'hFF", "8'hFF", "4'b1010"],
  },
  c: {
    words: words(
      "if else for while do switch case return break continue struct union enum typedef static const nullptr constexpr alignas thread_local typeof static_assert _BitInt bool",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"', 'L"a"', 'u8"a"', "'a'"],
    number: ["42", "0xFF", "0b1010", "1.5f", "42UL", "42wb", "1'000", "0x1p-3"],
  },
  c3: {
    words: words(
      "module import fn struct enum fault macro def defer try catch if else while foreach switch case default return bitstruct interface nextcase",
    ),
    comment: ["// a", "/* a */", "<* a *>"],
    string: ['"a"', "`a`"],
    number: ["42", "0xFF", "0b1010", "0o17", "1_000", "1.5e-3", "10u8", "1.5f"],
  },
  caddy: { comment: ["# a"], string: ['respond «"a"»', "respond «`a`»"] },
  cairo: {
    words: words(
      "fn let mut const struct enum trait impl mod use pub if else match loop while for return break continue ref of extern type",
    ),
    comment: ["// a", "/// a"],
    string: ['"a"', "'a'"],
    number: ["42", "0xFF", "1_000", "10_u8", "0b1010", "0o17"],
  },
  casbin: {
    comment: ["# a"],
    section: ["[request_definition]"],
    attr: ["«r» = sub"],
  },
  cedar: {
    words: words(
      "permit forbid when unless in has like if then else is true false principal action resource context",
    ),
    comment: ["// a"],
    string: ['"a"'],
    number: ["42"],
  },
  cel: {
    words: words("true false null in"),
    comment: ["// a"],
    string: ['"a"', "'a'", '"""a"""', 'r"a"', 'b"a"', "'''a'''", 'rb"a"'],
    number: ["42", "0xFF", "42u", "1.5", "1e3", "0xFFu"],
  },
  choicescript: { comment: ["*comment a"] },
  cisco: {
    words: words(
      "interface hostname router switchport shutdown access-list spanning-tree",
    ),
    comment: ["! a"],
    number: ["vlan «10»"],
  },
  civet: {
    words: words(
      "if else unless until loop for while return class extends import export from when switch then do async await and or not is isnt",
    ),
    comment: ["// a", "/* a */", "### a\nb ###"],
    string: ['"a"', "'a'", '"""a"""', "'''a'''", "`a`"],
    number: ["42", "0xFF", "1_000", "10n", "0b1010"],
  },
  clarity: {
    words: words(
      "define-public define-private define-read-only define-map define-data-var let begin asserts! try! unwrap! tx-sender contract-caller block-height stacks-block-height tenure-height",
    ),
    comment: [";; a"],
    string: ['"a"', 'u"a"'],
    number: ["42", "u42", "0xff"],
  },
  cobol: {
    words: words(
      "PERFORM MOVE DISPLAY ACCEPT COMPUTE EVALUATE WHEN END-IF END-PERFORM END-EVALUATE STOP RUN",
    ),
    comment: ["*> a"],
    string: ['DISPLAY «"a"».', "DISPLAY «'a'»."],
  },
  codeql: {
    words: words(
      "from where select import class extends predicate exists forall forex and or not if then else as instanceof implies any count module query private abstract override final overlay additional signature",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"'],
    number: ["42", "1.5"],
  },
  cpp: {
    words: words(
      "class template typename concept requires co_await co_yield co_return consteval constinit constexpr namespace using auto decltype noexcept nullptr static_assert mutable virtual explicit char8_t",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"', 'R"(a)"'],
    number: ["42", "0xFF", "0b1010", "1'000", "42uz", "1.5f"],
  },
  cql: {
    words: words(
      "SELECT FROM WHERE INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE KEYSPACE MATERIALIZED VIEW ALLOW FILTERING PRIMARY KEY CLUSTERING ORDER STATIC VECTOR ANN BATCH APPLY TTL TOKEN",
    ),
    comment: ["-- a", "// a", "/* a */"],
    string: ["'a'", "$$a$$"],
    number: ["42", "1.5", "0xFF"],
  },
  crontab: { comment: ["# a", "  «# a»"] },
  csharp: {
    words: words(
      "class record struct interface enum namespace using var async await yield return if else foreach switch when is as in out ref readonly checked unchecked required init file scoped allows field extension with and or not nameof global partial sealed",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"', '@"a"', '"""a"""', '"a"u8'],
    number: ["42", "0xFF", "0b1010", "1_000", "1.5f", "1.5m", "42UL"],
  },
  css: {
    comment: ["/* a */"],
    number: [
      "a { width: «10px» }",
      "a { width: «50%» }",
      "a { width: «1.5rem» }",
      "a { width: «10dvh» }",
      "a { width: «10cqw» }",
    ],
    string: ['a { content: «"b"» }'],
    attribute: [
      "a { «position-area»: top }",
      "a { «text-box»: trim-both }",
      "a { «anchor-name»: --a }",
      "a { «view-transition-name»: a }",
      "a { «field-sizing»: content }",
      "a { «interpolate-size»: allow-keywords }",
      "a { «corner-shape»: squircle }",
    ],
  },
  csv: { string: ['«"a"»,1'], number: ['"a",«1»'] },
  cue: {
    words: words(
      "package import for in if let true false null string int float bool bytes number and or",
    ),
    comment: ["// a"],
    string: ['"a"', "'a'", '"""\na\n"""', '#"a"#'],
    number: [
      "42",
      "0xFF",
      "0b1010",
      "0o17",
      "1_000",
      "1.5",
      "1Ki",
      "5M",
      "1e3",
    ],
  },
  cypher: {
    words: words(
      "MATCH WHERE RETURN CREATE MERGE DELETE DETACH SET REMOVE WITH UNWIND ORDER BY SKIP LIMIT OPTIONAL CALL YIELD UNION FOREACH USE",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"', "'a'"],
    number: ["42", "1.5", "0xFF", "0o17", "1e3"],
  },
  cython: {
    words: words(
      "cdef cpdef cimport ctypedef nogil gil inline extern public readonly fused def class with if else",
    ),
    comment: ["# a"],
    string: ['"a"', "'a'", '"""a"""', 'b"a"', 'r"a"'],
    number: ["42", "0xFF", "1_000", "1.5e-3"],
  },
  d2: { comment: ["# a", '"""\na\n"""'], string: ['x: «"a"»', "x: «'a'»"] },
  dafny: {
    words: words(
      "method function lemma predicate class module datatype codatatype requires ensures invariant decreases modifies reads var ghost forall exists while if then else match case returns assert assume calc yield trait extends import opened",
    ),
    comment: ["// a", "/* a /* b */ c */"],
    string: ['"a"', '@"a"', "'a'"],
    number: ["42", "0xFF", "1_000", "1.5"],
  },
  dart: {
    words: words(
      "class mixin extension enum abstract sealed base interface final late required async await yield switch case when if else for in is as try catch on with extends implements typedef covariant external factory operator",
    ),
    comment: ["// a", "/// a", "/* a */"],
    string: ['"a"', "'a'", "r'a'", '"""a"""', "'''a'''"],
    number: ["42", "0xFF", "1_000", "1.5e-3"],
  },
  datalog: {
    comment: ["// a", "/* a */", "% a"],
    string: ['"a"'],
    number: ["42", "0xFF", "1.5"],
  },
  dax: {
    words: words(
      "VAR RETURN EVALUATE DEFINE MEASURE ORDER BY CALCULATE FILTER SUM SUMX IF SWITCH TRUE FALSE NOT IN OFFSET WINDOW INDEX",
    ),
    comment: ["// a", "-- a", "/* a */"],
    string: ['"a"'],
    number: ["42", "1.5"],
  },
  dbml: {
    words: words("Table Ref Enum TableGroup Project Note indexes"),
    comment: ["// a", "/* a */"],
    string: ["'a'", "'''a'''"],
    number: ["42"],
  },
  dhall: {
    words: words(
      "let in if then else merge toMap assert using missing as with forall Bool Natural Integer Double Text List Optional Date Time True False None Some Type Kind",
    ),
    comment: ["-- a", "{- a {- b -} c -}"],
    string: ['"a"', "''\na\n''"],
    number: ["42", "+42", "-1.5", "0xFF", "2020-01-01"],
  },
  dialog: { comment: ["%% a"] },
  djot: {
    code: ["`a`"],
    strong: ["*a*"],
    emphasis: ["_a_"],
    comment: ["{% a %}"],
  },
  dotenv: {
    keyword: ["«export» A=b"],
    comment: ["# a"],
    string: ['A=«"b"»', "A=«'b'»", "A=«`b`»"],
    attr: ["«A»=b"],
  },
  dtrace: {
    words: words(
      "BEGIN END ERROR self this inline struct typedef translator provider",
    ),
    comment: ["/* a */"],
    string: ['"a"'],
    number: ["42", "0xFF", "42ULL"],
  },
  earthfile: {
    words: words(
      "FROM RUN COPY BUILD ARG ENV WORKDIR ENTRYPOINT CMD EXPOSE LABEL USER SAVE GIT LOCALLY FUNCTION IMPORT VERSION WAIT CACHE PROJECT TRY FINALLY",
    ),
    comment: ["# a"],
    string: ['RUN «"a"»'],
  },
  ejs: { comment: ["<!-- a -->", "<%# a %>"], "template-tag": ["«<%» a %>"] },
  esql: {
    words: words(
      "FROM ROW SHOW WHERE EVAL STATS BY SORT LIMIT KEEP DROP RENAME DISSECT GROK ENRICH MV_EXPAND LOOKUP JOIN CHANGE_POINT FORK COMPLETION SAMPLE INLINESTATS",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"', '"""a"""'],
    number: ["42", "1.5", "1e3"],
  },
  fennel: {
    words: words(
      "fn lambda let local global var set do if when each for while match case macro macros import-macros require-macros include accumulate icollect collect faccumulate fcollect tset values comment doto pick-args",
    ),
    comment: ["; a"],
    string: ['"a"'],
    number: ["42", "0xFF", "1_000", "1.5e-3"],
  },
  fish: {
    words: words(
      "function end if else switch case for in while begin and or not set return break continue builtin command",
    ),
    comment: ["# a"],
    string: ['"a"', "'a'"],
  },
  fluent: {
    comment: ["# a", "## a", "### a"],
    title: ["«foo» = bar"],
    string: ['a = { «"b"» }'],
    number: ["a = { «42» }"],
  },
  flux: {
    words: words(
      "import package option return if then else and or not exists builtin testcase",
    ),
    comment: ["// a"],
    string: ['"a"'],
    number: ["42", "1.5", "5m", "1h30m", "2020-01-01T00:00:00Z", "2020-01-01"],
    regexp: ["r =~ «/a/»"],
  },
  freemarker: { comment: ["<#-- a -->"], string: ['<#if a == «"b"»>'] },
  fstar: {
    words: words(
      "let rec val type module open match with if then else fun forall exists requires ensures decreases inline_for_extraction noextract unfold irreducible assume effect class instance",
    ),
    comment: ["// a", "(* a (* b *) c *)"],
    string: ['"a"'],
    number: ["42", "0xFF", "42ul", "0b1010", "0o17"],
  },
  gbnf: { comment: ["# a"], string: ['root ::= «"a"»'] },
  gdscript: {
    words: words(
      "func var const class class_name extends signal enum if elif else for while match when break continue return pass static await assert preload void self super true false null and or not in is as",
    ),
    comment: ["# a", "## a"],
    string: ['"a"', "'a'", '"""a"""', 'r"a"', "'''a'''"],
    symbol: ['&"a"', '^"a"'],
    number: ["42", "0xFF", "0b1010", "1_000", "1.5e-3"],
  },
  gdshader: {
    words: words(
      "uniform varying const void float int uint vec2 vec3 vec4 mat4 sampler2D struct if else for while return discard group_uniforms instance global in out inout",
    ),
    comment: ["// a", "/* a */"],
    number: ["42", "0xFF", "1.5", "42u", "1.5f", "1e3"],
  },
  gleam: {
    words: words(
      "fn pub let case if import as type opaque const use assert panic todo echo",
    ),
    comment: ["// a", "/// a", "//// a"],
    string: ['"a"'],
    number: ["42", "0xFF", "0b1010", "0o17", "1_000", "1.5e-3"],
    title: ["pub fn «foo»()"],
  },
  gnuplot: {
    words: words(
      "plot splot set unset replot fit pause load save do for if else while",
    ),
    comment: ["# a"],
    string: ['"a"', "'a'"],
    number: ["42", "1.5", "0xFF", "1e3"],
  },
  go: {
    words: words(
      "func var const type struct interface map chan go defer select switch case default if else for range return break continue fallthrough goto package import any comparable min max clear",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"', "`a`", "'a'"],
    number: ["42", "0xFF", "0b1010", "0o17", "1_000", "1.5e-3", "3i", "0x1p-2"],
  },
  gotmpl: {
    comment: ["{{/* a */}}", "{{- /* a */ -}}"],
    string: ['{{ «"a"» }}', "{{ «`a`» }}"],
    number: ["{{ «42» }}", "{{ «1.5» }}"],
  },
  graphviz: {
    words: words("graph digraph subgraph node edge strict"),
    comment: ["// a", "/* a */", "# a"],
    string: ['"a"'],
    number: ["42", "1.5", "-0.5"],
  },
  groq: {
    words: words("true false null in match asc desc"),
    comment: ["// a"],
    string: ['"a"', "'a'"],
    number: ["42", "1.5", "1e3"],
  },
  haproxy: {
    words: words(
      "bind server timeout option balance mode http-request tcp-request default_backend use_backend acl stick-table http-check maxconn log",
    ),
    comment: ["# a"],
    string: ['"a"'],
    number: ["42", "5s", "100k"],
  },
  harlowe: {
    comment: ["<!-- a -->"],
    string: ['(set: $a to «"b"»)'],
    number: ["(set: $a to «42»)"],
  },
  hcl: {
    words: words("for in if else endif endfor true false null"),
    comment: ["# a", "// a", "/* a */"],
    string: ['a = «"b"»', "a = «<<EOF\nb\nEOF»", "a = «<<-EOF\nb\nEOF»"],
    number: ["a = «42»", "a = «1.5e3»"],
  },
  heex: { comment: ["<!-- a -->", "<%!-- a --%>"], string: ['<a href=«"b"»>'] },
  helm: {
    comment: ["# a", "{{/* a */}}", "{{- /* a */ -}}"],
    string: ['{{ «"a"» }}'],
    number: ["{{ «42» }}"],
  },
  hlsl: {
    words: words(
      "cbuffer struct float float4 float4x4 half min16float int uint bool Texture2D SamplerState RWStructuredBuffer groupshared if else for while return discard register packoffset static const inout nointerpolation column_major row_major uint64_t globallycoherent",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"'],
    number: ["42", "0xFF", "1.5f", "1.5h", "42u", "42UL", "1e3"],
  },
  hocon: {
    words: words("include true false null"),
    comment: ["# a", "// a"],
    string: ['a = «"b"»', 'a = «"""b"""»'],
    number: ["a = «42»"],
    attr: ["«a» = 1", '«"a"» = 1', "«a» += 1"],
  },
  html: {
    comment: ["<!-- a -->"],
    string: ['<a href=«"b"»>', "<a href=«'b'»>"],
    meta: ["<!DOCTYPE html>"],
  },
  httpfile: {
    comment: ["# a", "// a"],
    keyword: [
      "«GET» https://a.b",
      "«POST» https://a.b",
      "«PATCH» https://a.b",
      "«QUERY» https://a.b",
    ],
  },
  hurl: {
    comment: ["# a"],
    keyword: ["«GET» https://a.b", "«PATCH» https://a.b"],
  },
  idris: {
    words: words(
      "module import data record where let in case of do if then else with total partial covering public export private interface implementation namespace mutual using parameters rewrite impossible auto default infixl infixr",
    ),
    comment: ["-- a", "{- a {- b -} c -}", "||| a"],
    string: ['"a"', '"""\na\n"""', '#"a"#'],
    number: ["42", "0xFF", "0b1010", "0o17", "1_000", "1.5e-3"],
    meta: ["«%default» total"],
  },
  imba: {
    words: words(
      "tag def prop attr if else elif unless for in of while until return class import export from let const self await async switch when do and or not is isnt",
    ),
    comment: ["# a"],
    string: ['"a"', "'a'"],
    number: ["42", "1.5", "0xFF", "1_000"],
  },
  ink: {
    comment: ["// a", "/* a */"],
    section: ["=== a ==="],
    operator: ["«->» a"],
  },
  java: {
    words: words(
      "enum sealed permits var yield switch case default if else for while do try catch finally throw throws return new instanceof static final abstract synchronized volatile transient native strictfp assert const goto",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"', '"""\na\n"""', "'a'"],
    number: ["42", "0xFF", "0b1010", "1_000", "1.5f", "42L", "0x1p-3"],
  },
  javascript: {
    words: words(
      "const let var function class extends if else for while do switch case return async await yield import export from of in new delete typeof instanceof void try catch finally throw globalThis structuredClone WeakRef FinalizationRegistry BigInt AggregateError",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"', "'a'", "`a`"],
    number: ["42", "0xFF", "0b1010", "0o17", "1_000", "10n", "1.5e-3"],
    regexp: ["a = «/b/gi»"],
  },
  jinja: {
    comment: ["{# a #}"],
    string: ['{{ «"a"» }}', "{{ «'a'» }}"],
    number: ["{{ «42» }}", "{{ «1.5» }}", "{{ «1_000» }}"],
  },
  jmespath: { string: ["«'a'»"], number: ["a[«0»]", "a[«-1»]"] },
  jq: {
    words: words(
      "def if then elif else end as reduce foreach try catch label import include and or not select map length keys to_entries from_entries with_entries limit first last splits ltrimstr rtrimstr trim ltrim rtrim toarray have_decnum getpath paths pick debug scan abs del halt_error input_line_number tojson fromjson ascii_downcase",
    ),
    comment: ["# a"],
    string: ['"a"'],
    number: ["42", "1.5", "1e3"],
  },
  json: {
    words: words("true false null"),
    string: ['[«"a"»]'],
    number: ["42", "-1.5", "1e3"],
    attr: ['{«"a"»: 1}'],
  },
  json5: {
    words: words("true false null Infinity NaN"),
    comment: ["// a", "/* a */"],
    string: ['"a"', "'a'"],
    number: ["42", "0xFF", ".5", "5.", "+1", "-1", "1e3"],
  },
  jsonata: {
    words: words("true false null and or in function"),
    comment: ["/* a */"],
    string: ['"a"', "'a'"],
    number: ["42", "1.5", "1e3"],
    regexp: ["$match(a, «/b/»)"],
  },
  jsonc: {
    words: words("true false null"),
    comment: ["// a", "/* a */"],
    string: ['[«"a"»]'],
    number: ["42", "-1.5", "1e3"],
    attr: ['{«"a"»: 1}'],
  },
  jsonnet: {
    words: words(
      "local function if then else for in import importstr importbin error assert self super null true false tailstrict",
    ),
    comment: ["# a", "// a", "/* a */"],
    string: ['"a"', "'a'", "|||\n  a\n|||", '@"a"', "@'a'"],
    number: ["42", "1.5", "1e3"],
  },
  just: {
    words: words("set export alias import mod if else unexport"),
    comment: ["# a"],
    string: ['a := «"b"»', "a := «'b'»", "a := «'''b'''»", 'a := «"""b"""»'],
    title: ["«foo»:", "«foo» a='b':"],
  },
  kcl: {
    words: words(
      "schema mixin protocol rule check import as if elif else for in lambda assert all any filter map and or not is True False None Undefined type",
    ),
    comment: ["# a"],
    string: ['"a"', "'a'", '"""a"""', 'r"a"'],
    number: ["42", "0xFF", "0o17", "0b1010", "1_000", "1Ki", "5M", "1.5"],
  },
  kconfig: {
    words: words(
      "menuconfig choice endchoice menu endmenu comment if endif source bool tristate string hex int prompt default depends select imply range optional visible help",
    ),
    comment: ["# a"],
    string: ['prompt «"a"»'],
    number: ["default «42»", "default «0xFF»"],
    title: ["config «FOO»", "menuconfig «FOO»"],
  },
  kdl: {
    comment: ["// a", "/* a /* b */ c */"],
    string: ['a «"b"»', 'a «#"b"#»', 'a «"""\nb\n"""»'],
    number: ["a «42»", "a «0xFF»", "a «0b1010»", "a «1_000»", "a «1.5e-3»"],
    literal: ["a «#true»", "a «#null»", "a «#inf»"],
  },
  koka: {
    words: words(
      "fun fn val var type struct effect ctl final handler handle with match if then else elif return module import pub inline noinline alias linear rec fip fbip tail abstract extern infixl",
    ),
    comment: ["// a", "/* a /* b */ c */"],
    string: ['"a"', 'r"a"', 'r#"a"#', "'a'"],
    number: ["42", "0xFF", "0b1010", "0o17", "1_000", "1.5e-3", "0x1p-3"],
  },
  kotlin: {
    words: words(
      "fun val var class object interface data sealed enum when if else for while do try catch finally throw return is as in out by companion override suspend inline reified crossinline noinline tailrec operator infix lateinit typealias expect actual annotation inner open abstract",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"', '"""a"""', "'a'"],
    number: ["42", "0xFF", "0b1010", "1_000", "1.5f", "42L", "42u", "42UL"],
  },
  kql: {
    words: words(
      "let where project extend summarize by join on kind take top sort order asc desc union render count distinct limit parse mv-expand mv-apply make-series project-away project-rename project-keep project-reorder evaluate invoke as and or not in between contains has startswith endswith sample-distinct",
    ),
    comment: ["// a"],
    string: ['"a"', "'a'", '@"a"', "h'a'"],
    number: ["42", "1.5", "0xFF", "5m", "1d", "100ms", "1e3"],
  },
  kv: {
    comment: ["# a"],
    string: ["text: «'a'»", 'text: «"a"»'],
    number: ["size: «42»"],
  },
  ldscript: {
    words: words(
      "SECTIONS MEMORY ENTRY OUTPUT_FORMAT OUTPUT_ARCH PROVIDE PROVIDE_HIDDEN KEEP ALIGN ASSERT INCLUDE PHDRS LOADADDR SIZEOF ADDR ORIGIN LENGTH NOLOAD",
    ),
    comment: ["/* a */"],
    string: ['"a"'],
    number: ["42", "0xFF", "64K", "1M"],
  },
  lean: {
    words: words(
      "def theorem lemma example structure class instance inductive where match with fun let in have show by do if then else for return mut import open namespace section end variable universe abbrev axiom noncomputable private protected partial unsafe macro syntax notation deriving extends try catch unless while repeat break continue mutual opaque attribute",
    ),
    comment: ["-- a", "/- a /- b -/ c -/", "/-- a -/"],
    string: ['"a"', 'r"a"', "'a'"],
    number: ["42", "0xFF", "0b1010", "0o17", "1.5e-3"],
  },
  lex: { comment: ["/* a */"], meta: ["%%"] },
  likec4: {
    words: words(
      "specification model views element relationship tag view include exclude style autoLayout of extends title description technology",
    ),
    comment: ["// a", "/* a */"],
    string: ["'a'", '"a"'],
  },
  liquid: {
    comment: [
      "{% comment %}a{% endcomment %}",
      "<!-- a -->",
      "{%- comment -%}a{%- endcomment -%}",
    ],
    string: ['{{ «"a"» }}', "{{ «'a'» }}"],
    number: ["{{ «42» }}", "{{ «1.5» }}"],
  },
  log: { string: ['msg=«"a"»'] },
  logql: {
    words: words(
      "sum rate count_over_time by without and or unless json logfmt regexp unpack line_format label_format unwrap avg min max topk bottomk sort sort_desc bytes_rate quantile_over_time ignoring on group_left group_right offset decolorize drop keep approx_topk",
    ),
    comment: ["# a"],
    string: ['"a"', "`a`"],
    number: ["42", "1.5", "5m", "1h30m", "10KB", "5MiB"],
  },
  lookml: {
    comment: ["# a"],
    string: ['label: «"a"»'],
    "title.class": ["view: «a» {}"],
  },
  luau: {
    words: words(
      "local function end if then else elseif for while repeat until do return break continue type export and or not nil true false in typeof",
    ),
    comment: ["-- a", "--[[ a ]]", "--[==[ a ]==]"],
    string: ['"a"', "'a'", "[[a]]", "`a`", "[==[a]==]"],
    number: ["42", "0xFF", "0b1010", "1_000", "1.5e-3"],
  },
  markdoc: {
    section: ["# a"],
    strong: ["**a**"],
    code: ["`a`"],
    comment: ["{% comment %}a{% /comment %}"],
  },
  marko: { comment: ["<!-- a -->"], string: ['<a href=«"b"»>'] },
  mdx: { strong: ["**a**"], comment: ["{«/* a */»}"] },
  mermaid: {
    words: words(
      "graph flowchart sequenceDiagram classDiagram stateDiagram erDiagram gantt pie subgraph end participant actor loop alt opt par gitGraph mindmap timeline journey quadrantChart sankey-beta block-beta xychart-beta kanban architecture-beta stateDiagram-v2 requirementDiagram",
    ),
    comment: ["%% a"],
    string: ['"a"'],
  },
  meson: {
    words: words(
      "if elif else endif foreach endforeach break continue and or not in true false",
    ),
    comment: ["# a"],
    string: ["'a'", "'''a'''", "f'a'"],
    number: ["42", "0xFF", "0b1010", "0o17"],
  },
  metal: {
    words: words(
      "kernel vertex fragment device constant thread threadgroup struct float float4 half4 texture2d sampler if else for return using namespace",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"'],
    number: ["42", "0xFF", "1.5f", "1.5h", "42u"],
  },
  mlir: { comment: ["// a"], string: ['"a"'], number: ["42", "0xFF", "1.5"] },
  modelfile: {
    words: words("FROM PARAMETER TEMPLATE SYSTEM ADAPTER LICENSE MESSAGE"),
    comment: ["# a"],
    string: ['SYSTEM «"a"»', 'SYSTEM «"""a\nb"""»'],
    number: ["PARAMETER temperature «0.7»"],
  },
  mojo: {
    words: words(
      "fn def struct trait var let alias if elif else for while return import from as in and or not is raise raises try except finally with pass break continue owned inout borrowed mut out deinit ref comptime lambda where",
    ),
    comment: ["# a"],
    string: ['"a"', "'a'", '"""a"""', 'r"a"', 't"a"'],
    number: ["42", "0xFF", "0b1010", "0o17", "1_000", "1.5e-3"],
    title: ["fn «foo»():", "def «foo»():", "struct «Foo»:"],
  },
  move: {
    words: words(
      "module script public entry fun struct has copy drop store key let mut if else while loop return abort use friend const acquires move native spec enum match macro as break continue",
    ),
    comment: ["// a", "/* a */"],
    string: ['b"a"', 'x"ff"', '"a"'],
    number: ["42", "0xFF", "1_000", "42u8", "42u256"],
  },
  nextflow: {
    words: words("params include channel emit def if else return"),
    keyword: [
      "«process» A {}",
      "«workflow» {}",
      "«input»:",
      "«script»:",
      "«publish»:",
    ],
    comment: ["// a", "/* a */"],
    string: ['"a"', "'a'", '"""a"""', "'''a'''"],
    number: ["42", "1.5", "0xFF"],
  },
  nickel: {
    words: words(
      "let in fun if then else match forall import rec true false null",
    ),
    comment: ["# a"],
    string: ['"a"', 'm%"a"%'],
    number: ["42", "1.5", "1e3", "0xFF", "0b1010", "0o17"],
  },
  nomnoml: { comment: ["// a"], meta: ["#direction: right"] },
  nushell: {
    words: words(
      "def let mut const if else match for while loop return break continue use export module source overlay alias extern hide where each try catch do export-env hide-env",
    ),
    comment: ["# a"],
    string: ['"a"', "'a'", "`a`", "r#'a'#"],
    number: [
      "42",
      "0xff",
      "0b1010",
      "0o17",
      "1.5",
      "5sec",
      "10kb",
      "2020-01-01",
    ],
  },
  objectivec: {
    comment: ["// a", "/* a */"],
    string: ['"a"', '@"a"'],
    number: ["42", "0xFF"],
  },
  odin: {
    words: words(
      "package import proc struct enum union map dynamic if else when for in not_in switch case return defer using cast transmute distinct where or_else or_return or_break or_continue foreign context bit_set bit_field matrix do break continue fallthrough auto_cast",
    ),
    comment: ["// a", "/* a /* b */ c */"],
    string: ['"a"', "`a`", "'a'"],
    number: ["42", "0xFF", "0b1010", "0o17", "1_000", "1.5e-3", "1.5i"],
    title: ["«main» :: proc() {"],
  },
  openfga: {
    words: words(
      "model schema type relations define self or and from condition",
    ),
    keyword: ["define a: b «but not» c"],
    comment: ["# a"],
  },
  org: { section: ["* a", "** a"], comment: ["# a"], code: ["~a~", "=a="] },
  pgsql: {
    words: words(
      "SELECT FROM WHERE INSERT UPDATE DELETE MERGE RETURNING WITH RECURSIVE LATERAL GENERATED CREATE MATERIALIZED VIEW DO BEGIN COMMIT",
    ),
    comment: ["-- a", "/* a */"],
    string: ["'a'"],
    number: ["42", "1.5"],
  },
  php: {
    words: words(
      "class interface trait enum function fn abstract final readonly public private protected static if else elseif foreach while for match switch case return yield try catch finally throw new clone instanceof namespace use echo never",
    ),
    comment: ["// a", "# a", "/* a */"],
    string: ['"a"', "'a'", "<<<EOT\na\nEOT"],
    number: ["42", "0xFF", "0b1010", "0o17", "1_000", "1.5e-3"],
  },
  pikchr: {
    words: words(
      "box circle ellipse arrow line spline oval cylinder file move arc diamond",
    ),
    comment: ["# a", "// a", "/* a */"],
    string: ['"a"'],
    number: ["42", "1.5", "2cm", "0xFF"],
  },
  pkl: {
    words: words(
      "module import extends amends class typealias function local hidden external abstract open const fixed new if else when for in is as let throw trace read null true false this super outer out unknown nothing",
    ),
    comment: ["// a", "/// a", "/* a */"],
    string: ['"a"', '"""\na\n"""', '#"a"#'],
    number: ["42", "0xFF", "0b1010", "0o17", "1_000", "1.5e-3"],
    title: ["class «Foo» {"],
  },
  plantuml: {
    words: words(
      "participant actor class interface enum package note end if else endif start stop component database",
    ),
    comment: ["' a", "/' a '/"],
    string: ['"a"'],
    meta: ["@startuml", "@enduml"],
  },
  plsql: {
    words: words(
      "DECLARE BEGIN END IF THEN ELSIF ELSE LOOP WHILE FOR IN EXCEPTION WHEN RAISE RETURN PROCEDURE FUNCTION PACKAGE BODY TRIGGER CURSOR OPEN FETCH CLOSE FORALL PRAGMA TYPE CONTINUE",
    ),
    comment: ["-- a", "/* a */"],
    string: ["'a'", "q'[a]'"],
    number: ["42", "1.5", "1.5f", "1.5d", "1e3"],
  },
  po: {
    words: words("msgid msgstr msgctxt msgid_plural"),
    comment: ["# a", "#. a"],
    string: ['msgid «"a"»'],
  },
  polar: {
    words: words(
      "if and or not in matches cut allow actor resource test assert assert_not setup iff type",
    ),
    comment: ["# a"],
    string: ['"a"'],
    number: ["42", "1.5"],
  },
  powerquery: {
    words: words(
      "let in if then else each as is type meta error try otherwise catch section shared and or not true false null optional table record list",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"'],
    number: ["42", "1.5", "0xFF", "1e3"],
  },
  prisma: {
    words: words(
      "model enum type datasource generator view String Int Boolean DateTime Float Json Bytes Decimal BigInt true false",
    ),
    comment: ["// a"],
    doctag: ["/// a"],
    string: ['url = «"a"»'],
    number: ["@default(«42»)"],
  },
  promql: {
    words: words(
      "sum rate avg max min count by without on ignoring group_left group_right and or unless offset bool histogram_quantile topk bottomk stddev quantile count_values group limitk",
    ),
    comment: ["# a"],
    string: ['"a"', "'a'", "`a`"],
    number: ["42", "1.5", "5m", "1h30m", "0xFF", "1e3"],
  },
  prql: {
    words: words(
      "from select filter derive group aggregate sort take join window let func case into module type true false null loop append",
    ),
    comment: ["# a"],
    string: ['"a"', "'a'", 'f"a"', 's"a"', 'r"a"', '"""a"""'],
    number: ["42", "1.5", "1_000", "0xFF", "0b1010", "0o17", "1e3", "5days"],
  },
  pug: {
    comment: ["//- a", "// a"],
    string: ["a(href=«'b'»)", 'a(href=«"b"»)'],
  },
  purescript: {
    words: words(
      "module import where data type newtype class instance derive let in case of do ado if then else forall foreign infixl infixr as hiding true false",
    ),
    comment: ["-- a", "{- a -}"],
    string: ['"a"', '"""a"""', "'a'"],
    number: ["42", "0xFF", "1_000", "1.5e-3"],
  },
  python: {
    words: words(
      "def class if elif else for while try except finally with as import from return yield raise lambda pass break continue global nonlocal assert async await and or not in is del True False None match case type",
    ),
    comment: ["# a"],
    string: ['"a"', "'a'", '"""a"""', 'r"a"', 'b"a"', 'f"a"', 'rb"a"', 't"a"'],
    number: ["42", "0xFF", "0b1010", "0o17", "1_000", "1.5e-3", "3j"],
  },
  racket: {
    words: words(
      "define lambda let let* letrec if cond case when unless begin set! struct require provide module for for/list match define-syntax syntax-rules parameterize with-handlers else define-values let-values",
    ),
    comment: ["; a", "#| a |#"],
    string: ['"a"', '#"a"', '#rx"a"', '#px"a"'],
    number: ["42", "1.5", "1/2", "#xFF", "#b1010", "1e3", "+inf.0"],
    symbol: ["'a"],
  },
  raku: {
    words: words(
      "my our has class role grammar method sub multi token rule regex if elsif else unless for while until loop given when default return use module enum subset does is where try gather take react whenever supply",
    ),
    comment: ["# a", "#`( a )", "#`[ a ]"],
    string: ['"a"', "'a'", "q{a}", "Q[a]", "qq{a}"],
    number: ["42", "0xFF", "0b1010", "0o17", "1_000", "1.5e-3", "0d10"],
  },
  razor: { comment: ["@* a *@", "<!-- a -->"] },
  regex: {
    regexp: ["[a-z]"],
    built_in: ["\\d"],
    "title.function": ["(?<«n»>a)"],
  },
  rego: {
    words: words(
      "package import default if else contains every some in not with as true false null count sum max min sort sprintf input data",
    ),
    comment: ["# a"],
    string: ['"a"', "`a`"],
    number: ["42", "1.5", "1e3"],
    built_in: [
      "«object.get»(a, b)",
      "«json.unmarshal»(a)",
      "«regex.match»(a, b)",
      "«time.now_ns»()",
      "«http.send»(a)",
    ],
  },
  renpy: {
    words: words(
      "label menu jump call return scene show hide play stop queue define default init python image transform screen if elif else while pass style translate with at",
    ),
    comment: ["# a"],
    string: ['"a"', "'a'"],
    number: ["42", "1.5"],
  },
  rescript: {
    words: words(
      "let rec type module open include external switch if else for while try catch exception as mutable await async when and in to downto lazy assert true false",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"', "`a`"],
    number: ["42", "0xFF", "0b1010", "0o17", "1_000", "1.5e-3", "10n"],
  },
  riscv: {
    words: words(
      "add addi sub lw sw lui jal beq bne ecall li la mv ret fadd.s amoadd.w",
    ),
    comment: ["# a"],
    string: ['.string «"a"»'],
    number: ["42", "0xFF", "-1", "0b1010"],
  },
  robotframework: {
    section: ["*** Test Cases ***", "*** Settings ***"],
    comment: ["# a"],
    variable: ["Log    «${a}»", "Log    «@{a}»"],
  },
  roc: {
    words: words(
      "app module package import if then else when is match and or as expect crash dbg return var for in try provides platform",
    ),
    comment: ["# a", "## a"],
    string: ['"a"', '"""a"""', "'a'"],
    number: ["42", "0xFF", "0b1010", "1_000", "1.5e-3", "42u8", "1.5dec"],
  },
  ron: {
    words: words("true false Some None inf NaN"),
    comment: ["// a", "/* a /* b */ c */"],
    string: ['"a"', 'r"a"', 'r#"a"#', "'a'", 'b"a"'],
    number: ["42", "0xFF", "0b1010", "0o17", "1_000", "1.5e-3", "42u8"],
  },
  rpmspec: {
    comment: ["# a"],
    section: ["%description"],
    attr: ["«Name»: a"],
    keyword: ["«%define» a 1"],
  },
  rst: {
    comment: [".. a"],
    strong: ["**a**"],
    emphasis: ["*a*"],
    code: ["``a``"],
  },
  rust: {
    words: words(
      "fn let mut const static struct enum trait impl mod use pub crate super self Self if else match loop while for in return break continue move ref dyn async await unsafe extern type where as union drop",
    ),
    comment: ["// a", "/// a", "/* a */"],
    string: ['"a"', 'r"a"', 'r#"a"#', 'b"a"', 'c"a"', "'a'"],
    number: [
      "42",
      "0xFF",
      "0b1010",
      "0o17",
      "1_000",
      "1.5e-3",
      "42u8",
      "1.5f64",
    ],
  },
  semver: {
    number: ["«1».2.3"],
    symbol: ["1.2.3«-beta.1»"],
    meta: ["1.2.3«+5»"],
  },
  shaderlab: {
    keyword: ['«Shader» "a" {}'],
    words: words(
      "Properties SubShader Pass Tags LOD Fallback CustomEditor Blend BlendOp ZWrite ZTest Cull ColorMask Stencil Offset Category UsePass GrabPass ReadMask WriteMask Conservative AlphaToMask",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"'],
    number: ["42", "1.5"],
  },
  slint: {
    words: words(
      "component inherits import export from property callback in out in-out private if for struct enum global states animate return pure public function",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"'],
    number: ["42", "1.5", "42px", "100ms", "50%", "10phx", "1.5rem", "90deg"],
  },
  smithy: {
    words: words(
      "namespace use service resource operation structure union list map string integer boolean blob timestamp enum intEnum document long bigDecimal metadata apply with for true false null",
    ),
    comment: ["// a", "/// a"],
    string: ['"a"', '"""\na\n"""'],
    number: ["42", "1.5"],
  },
  snort: {
    words: words(
      "alert log pass drop reject block tcp udp icmp ip http ssl file",
    ),
    comment: ["# a"],
    string: ['msg:«"a"»;'],
  },
  solidity: {
    words: words(
      "contract interface library function modifier event error struct enum mapping public private internal external view pure payable returns return if else for while do emit revert require assert constructor fallback receive memory storage calldata transient unchecked assembly using immutable constant override virtual address uint256 bytes32 bool string try catch new delete type abstract is",
    ),
    comment: ["// a", "/* a */", "/// a"],
    string: ['"a"', "'a'", 'hex"ff"', 'unicode"a"'],
    number: ["42", "0xFF", "1_000", "0xdead_beef", "1e18", "1.5e3"],
  },
  spade: {
    words: words(
      "entity fn pipeline struct enum impl trait use mod let match if else inst stage in pub inout mut for",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"'],
    number: ["42", "0xFF", "0b1010", "1_000", "42u8"],
  },
  sparql: {
    words: words(
      "SELECT WHERE PREFIX BASE FILTER OPTIONAL UNION GRAPH ORDER BY LIMIT OFFSET DISTINCT CONSTRUCT ASK DESCRIBE BIND VALUES SERVICE MINUS GROUP HAVING INSERT DELETE DATA LOAD CLEAR EXISTS SILENT REDUCED UNDEF",
    ),
    comment: ["# a"],
    string: ['"a"', "'a'", '"""a"""'],
    number: ["42", "1.5", "1e3"],
  },
  spicedb: {
    words: words(
      "definition relation permission caveat nil use with expiration",
    ),
    comment: ["// a", "/* a */"],
  },
  splunk: {
    words: words(
      "stats eval where rex table sort head timechart BY AS by as tstats spath mvexpand count avg dc",
    ),
    comment: ["```a```"],
    string: ['"a"'],
    number: ["42", "1.5"],
  },
  sshconfig: {
    words: words(
      "Host Match HostName User Port IdentityFile ProxyJump ForwardAgent Include AddKeysToAgent StrictHostKeyChecking",
    ),
    comment: ["# a"],
  },
  starlark: {
    words: words(
      "def load return if elif else for in and or not pass break continue lambda True False None",
    ),
    comment: ["# a"],
    string: ['"a"', "'a'", '"""a"""', 'r"a"', 'b"a"', "'''a'''"],
    number: ["42", "0xFF", "0o17", "1.5e-3"],
  },
  structurizr: {
    words: words(
      "workspace model views person softwareSystem container component deploymentEnvironment deploymentNode systemContext autoLayout theme include exclude styles element relationship configuration",
    ),
    comment: ["// a", "# a", "/* a */"],
    string: ['"a"'],
  },
  surrealql: {
    words: words(
      "SELECT FROM WHERE CREATE UPDATE DELETE RELATE INSERT DEFINE TABLE FIELD INDEX EVENT LIVE KILL LET RETURN IF ELSE FOR FETCH UPSERT ALTER REBUILD OMIT ONLY SPLIT TIMEOUT PARALLEL BREAK CONTINUE THROW ACCESS",
    ),
    comment: ["-- a", "# a", "// a", "/* a */"],
    string: ['"a"', "'a'", "r'a'", "d'2020-01-01T00:00:00Z'", "u'a'", "s'a'"],
    number: ["42", "1.5", "1.5f", "42dec", "1h30m", "5s"],
  },
  svelte: {
    comment: ["<!-- a -->"],
    string: ['<a href=«"b"»>'],
    keyword: ["{«#if» a}{/if}", "{«$state»(0)}"],
    variable: ["{«$a»}"],
  },
  swift: {
    words: words(
      "func var let class struct enum protocol extension actor if else guard switch case default for in while repeat return throw throws rethrows try catch defer async await import init deinit subscript typealias associatedtype some any inout mutating nonisolated isolated sending borrowing consuming package macro each",
    ),
    comment: ["// a", "/* a /* b */ c */"],
    string: ['"a"', '"""\na\n"""', '#"a"#'],
    number: ["42", "0xFF", "0b1010", "0o17", "1_000", "1.5e-3", "0x1p-3"],
  },
  systemd: {
    comment: ["# a", "; a"],
    section: ["[Unit]", "[Service]"],
    built_in: ["«Restart»=on-failure"],
  },
  templ: {
    words: words("package import func"),
    comment: ["// a", "/* a */"],
    title: ["templ «Foo»() {}"],
  },
  textproto: {
    comment: ["# a"],
    string: ['a: «"b"»', "a: «'b'»"],
    number: ["a: «42»", "a: «1.5»", "a: «0xFF»", "a: «1.5f»"],
  },
  tlaplus: {
    words: words(
      "MODULE EXTENDS VARIABLES CONSTANTS CONSTANT VARIABLE ASSUME THEOREM LET IN IF THEN ELSE CASE OTHER CHOOSE EXCEPT DOMAIN SUBSET UNION UNCHANGED ENABLED INSTANCE WITH LOCAL RECURSIVE LAMBDA",
    ),
    comment: ["\\* a", "(* a (* b *) c *)"],
    string: ['"a"'],
    number: ["42"],
  },
  toml: {
    comment: ["# a"],
    string: ['a = «"b"»', "a = «'b'»", 'a = «"""b"""»', "a = «'''b'''»"],
    number: [
      "a = «42»",
      "a = «0xFF»",
      "a = «0b1010»",
      "a = «0o17»",
      "a = «1_000»",
      "a = «1.5e-3»",
      "a = «inf»",
      "a = «nan»",
      "a = «1979-05-27T07:32:00Z»",
      "a = «1979-05-27»",
      "a = «07:32:00»",
      "a = «07:32»",
      "a = «-1»",
    ],
    attr: ["«a» = 1", '«"a"» = 1', "«'a'» = 1"],
  },
  traceql: {
    words: words(
      "true false nil by count avg min max sum select rate with quantile_over_time histogram_over_time compare topk bottomk",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"', "`a`"],
    number: ["42", "1.5", "5ms", "1h30m"],
  },
  tsq: {
    comment: ["; a"],
    string: ['"a"'],
    variable: ["(a) «@b»"],
    number: ["(#offset! @a «0»)"],
  },
  tsql: {
    words: words(
      "SELECT FROM WHERE INSERT UPDATE DELETE MERGE USING MATCHED TOP OUTPUT DECLARE BEGIN END IF ELSE WHILE TRY CATCH THROW EXEC GO CREATE PROCEDURE PIVOT CROSS APPLY OVER PARTITION TRAN COMMIT ROLLBACK",
    ),
    comment: ["-- a", "/* a */"],
    string: ["'a'", "N'a'"],
    number: ["42", "1.5", "0xFF", "1e3"],
  },
  tsrx: {
    words: words(
      "component if else for return const let import export from function",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"', "'a'", "`a`"],
    number: ["42", "0xFF", "1_000"],
  },
  turtle: {
    words: words("a true false PREFIX BASE"),
    comment: ["# a"],
    string: ['"a"', "'a'", '"""a"""', "'''a'''"],
    number: ["42", "1.5", "1e3"],
  },
  typescript: {
    words: words(
      "interface type enum declare abstract implements readonly public private protected keyof infer satisfies asserts as any unknown never string number boolean symbol bigint object override accessor using globalThis",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"', "'a'", "`a`"],
    number: ["42", "0xFF", "1_000", "10n"],
  },
  typespec: {
    words: words(
      "namespace model interface op enum union alias import using scalar extends is extern dec fn const typeof valueof init never unknown void",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"', '"""\na\n"""'],
    number: ["42", "1.5", "0xFF", "0b1010", "1e3"],
  },
  typst: {
    comment: ["// a", "/* a */"],
    title: ["= a", "== a"],
    strong: ["*a*"],
    emphasis: ["_a_"],
    string: ['#let a = «"b"»'],
    number: [
      "#let a = «42»",
      "#let a = «12pt»",
      "#let a = «1.5em»",
      "#let a = «50%»",
      "#let a = «0xff»",
    ],
  },
  uiua: {
    comment: ["# a"],
    string: ['"a"', "@a", '$"a"'],
    number: ["42", "1.5", "¯5", "1e3"],
    literal: ["π", "η", "τ", "∞"],
  },
  unison: {
    words: words(
      "type ability structural unique where let match with cases if then else do handle use forall namespace true false termLink typeLink",
    ),
    comment: ["-- a", "{- a {- b -} c -}"],
    string: ['"a"', '"""\na\n"""'],
    number: ["42", "+42", "-42", "1.5", "0xFF", "0xsab", "0b1010", "0o17"],
  },
  url: {
    meta: ["«https://»a.b"],
    number: ["https://a.b«:80»/c"],
    attr: ["https://a.b/?«c»=d"],
    symbol: ["https://a.b/«#c»"],
  },
  v: {
    words: words(
      "fn mut pub struct enum interface import module if else for in is match return defer go spawn lock rlock shared unsafe const type or as none true false union asm assert goto static select sizeof typeof isreftype atomic break continue",
    ),
    comment: ["// a", "/* a /* b */ c */"],
    string: ['"a"', "'a'", "r'a'", "c'a'", "`a`"],
    number: ["42", "0xFF", "0b1010", "0o17", "1_000", "1.5e-3"],
  },
  vcl: {
    words: words(
      "sub backend acl import include set unset call return if else elsif elseif new probe director synthetic regsub regsuball hash_data vcl",
    ),
    comment: ["# a", "// a", "/* a */"],
    string: ['"a"', '{"a"}'],
    number: ["42", "1.5", "5s", "2m", "100ms", "10MB"],
  },
  verilog: {
    words: words(
      "module endmodule input output inout wire reg logic assign always always_ff always_comb begin end if else case endcase for generate endgenerate parameter localparam initial posedge negedge interface endinterface package",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"'],
    number: ["42", "8'hFF", "4'b1010"],
  },
  verse: {
    words: words(
      "using module class interface struct enum if then else for loop var set where case return and or not block spawn sync race rush branch break defer",
    ),
    meta: ["f«<suspends>»()", "f«<public>»()", "f«<decides>»()"],
    comment: ["# a", "<# a <# b #> c #>"],
    string: ['"a"'],
    number: ["42", "1.5", "0xFF"],
  },
  veryl: {
    words: words(
      "module interface package input output inout logic bit var let const param assign always_ff always_comb if else for in function return enum struct union import export initial final modport inst case switch default unsafe embed include type clock reset",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"'],
    number: ["42", "8'hFF", "4'b1010", "1_000", "'0"],
  },
  vrl: {
    words: words(
      "if else null true false abort return for_each parse_json now del exists",
    ),
    comment: ["# a"],
    regexp: ["r'a'"],
    string: ['"a"', "s'a'", "t'2020-01-01T00:00:00Z'"],
    number: ["42", "1.5", "1_000", "1e3"],
  },
  vue: {
    comment: ["<!-- a -->"],
    string: ['<a href=«"b"»>'],
    variable: ['<a «:b»="c">', '<a «@b»="c">'],
    keyword: ['<a «v-if»="b">'],
  },
  vyper: {
    words: words(
      "def event struct interface enum flag constant immutable public private external internal view pure payable if elif else for in range return assert raise pass log self msg block tx uint256 address bool implements uses initializes exports extcall staticcall import from as transient",
    ),
    comment: ["# a"],
    string: ['"a"', "'a'", '"""a"""', 'b"a"', 'x"ff"'],
    number: ["42", "0xFF", "1_000", "1.5", "0b1010"],
    title: ["def «foo»():", "event «Foo»: pass", "struct «Foo»: pass"],
  },
  wdl: {
    keyword: [
      "«workflow» a {}",
      "«task» a {}",
      "«input» {}",
      "«runtime» {}",
      "«requirements» {}",
      "«hints» {}",
      "«scatter» (a in b) {}",
    ],
    words: words(
      "call if then else import as version struct alias object String Int Float Boolean File Array Map Pair",
    ),
    comment: ["# a"],
    string: ['"a"', "'a'"],
    number: ["42", "1.5", "0xFF", "1e3"],
  },
  wgsl: {
    words: words(
      "fn var let const struct if else for while loop switch case default return break continue continuing discard override alias enable requires diagnostic const_assert vec4f mat4x4f array atomic bool i32 u32 f32 f16",
    ),
    keyword: ["var<«storage», read> a;", "var<storage, «read_write»> a;"],
    comment: ["// a", "/* a /* b */ c */"],
    number: [
      "42",
      "42u",
      "42i",
      "1.5f",
      "1.5h",
      "0xFF",
      "0xFFu",
      "0x1p-3",
      "1e3",
      ".5",
    ],
  },
  wit: {
    words: words(
      "package world interface use import export func record variant enum resource include type flags constructor static with as async string u8 s32 f64 bool char list option result tuple own borrow stream future",
    ),
    comment: ["// a", "/// a", "/* a /* b */ c */"],
  },
  yacc: {
    comment: ["// a", "/* a */"],
    meta: ["%%"],
    keyword: ["«%token» A", "«%left» A", "«%type» <a> b", "«%nterm» a"],
  },
  yang: {
    words: words(
      "module submodule namespace prefix import include revision container list leaf leaf-list type key description typedef grouping uses augment rpc notification choice case when must default config mandatory identity feature if-feature action anydata range pattern",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"', "'a'"],
    number: ["42", "1.5"],
  },
  yara: {
    keyword: ["«rule» a {}"],
    section: [" «meta:»", " «strings:»", " «condition:»"],
    words: words(
      "private global import include all any of them for in and or not filesize entrypoint at matches contains wide ascii nocase fullword xor base64 defined icontains startswith iequals none",
    ),
    comment: ["// a", "/* a */"],
    string: ['"a"'],
    number: ["42", "0xFF", "10KB", "5MB", "1.5", "0o17"],
  },
  yarnspinner: { comment: ["// a"], attr: ["«title»: a"] },
  zig: {
    words: words(
      "const var fn pub struct enum union error if else while for switch return break continue defer errdefer try catch orelse and or comptime inline noinline export extern packed align test unreachable undefined null true false anytype anyopaque type usize u8 i32 f64 bool void noreturn threadlocal volatile allowzero linksection callconv addrspace asm opaque suspend resume nosuspend",
    ),
    comment: ["// a"],
    doctag: ["/// a", "//! a"],
    string: ['"a"', "\\\\a", "'a'"],
    number: ["42", "0xFF", "0b1010", "0o17", "1_000", "1.5e-3", "0x1.8p3"],
    title: ["fn «foo»() void"],
  },
};
