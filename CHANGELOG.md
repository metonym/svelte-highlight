# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [8.1.0](https://github.com/metonym/svelte-highlight/releases/tag/v8.1.0) - 2026-12-30

**Features**

- require Svelte 5.56 or later; apps on 5.26 to 5.55 need to upgrade Svelte first ([#723](https://github.com/metonym/svelte-highlight/pull/723))
- the components no longer cause deprecation warnings on Svelte 5.62 and later, which deprecates `class:`, `use:` and `{@const}` ([#723](https://github.com/metonym/svelte-highlight/pull/723))

**Fixes**

- `AnsiOutput`, `CodeWindow`, `FileTabs`, `HighlightStyle` and `MarkdownStream` keep their own class when `class` is `undefined`, which removed it and the styles that depend on it ([#723](https://github.com/metonym/svelte-highlight/pull/723))
- `DiffFileList`, `DiffMinimap`, `DiffStats`, `DiffView` and `HighlightDiff` accept an array or object `class`, which rendered as `[object Object]` or a comma-separated string ([#723](https://github.com/metonym/svelte-highlight/pull/723))

## [8.0.3](https://github.com/metonym/svelte-highlight/releases/tag/v8.0.3) - 2026-12-28

**Fixes**

- `bash` styles every comment, not only one at the start of the input, and `ini` styles numbers; `shell` and `crontab` had the `bash` bug too ([#721](https://github.com/metonym/svelte-highlight/pull/721))
- about 75 custom grammars recognize comments, numbers, strings and keywords they missed, such as nested block comments in `dafny`, `odin`, `v` and `wgsl` ([#721](https://github.com/metonym/svelte-highlight/pull/721))
- titles and variables in 16 custom grammars, such as `fish`, `prisma` and `svelte`, get a color with the `css-highlights` engine and styled tokens ([#721](https://github.com/metonym/svelte-highlight/pull/721))
- `AnsiOutput`, `HighlightEditable`, `HighlightStream`, `HighlightVirtual` and `Typewriter` keep code left to right inside `dir="rtl"`, which moved a line's trailing punctuation to its start ([#721](https://github.com/metonym/svelte-highlight/pull/721))
- `AnsiOutput` renders without `text`, and `HighlightStream`, `MarkdownStream` and `HighlightEditable` render `null` or a number, which threw ([#721](https://github.com/metonym/svelte-highlight/pull/721))
- every optional prop accepts `undefined` under `exactOptionalPropertyTypes` ([#721](https://github.com/metonym/svelte-highlight/pull/721))

## [8.0.2](https://github.com/metonym/svelte-highlight/releases/tag/v8.0.2) - 2026-12-28

**Fixes**

- `svelte-highlight/dom` loads on Safari before 16.4, which rejects lookbehind in a regex ([#720](https://github.com/metonym/svelte-highlight/pull/720))
- `applyReview`, `toUnifiedPatch` and `applyEdits` take files over 125,000 lines, which threw a `RangeError` in Chrome and Node ([#720](https://github.com/metonym/svelte-highlight/pull/720))
- the worker highlighter loads a grammar again after a failed load, which left that language broken until the page reloaded ([#720](https://github.com/metonym/svelte-highlight/pull/720))
- the `Typewriter` and `DiffView` carets keep blinking under `prefers-reduced-motion`, as `HighlightStream`'s does ([#720](https://github.com/metonym/svelte-highlight/pull/720))

## [8.0.1](https://github.com/metonym/svelte-highlight/releases/tag/v8.0.1) - 2026-12-27

**Fixes**

- `createEditor` with `readonly` blocks typing, deleting and undo, which still changed the text and called `onChange` ([#718](https://github.com/metonym/svelte-highlight/pull/718))
- `parseEdits` reads a whole file from a fenced block, not only its first line, and allows fences longer than three backticks ([#716](https://github.com/metonym/svelte-highlight/pull/716))
- `parsePatch` and `parseEdits` keep removed lines that start with `-- ` and added lines that start with `++ `, which they read as file headers ([#717](https://github.com/metonym/svelte-highlight/pull/717))

## [8.0.0](https://github.com/metonym/svelte-highlight/releases/tag/v8.0.0) - 2026-12-26

The components are written in Svelte 5 runes. See [MIGRATION.md](https://github.com/metonym/svelte-highlight/blob/v8.0.0/MIGRATION.md) to upgrade from version 7.

**Breaking Changes**

- require Svelte 5.26 or later, now declared as an optional peer dependency; Svelte 3 and 4 stay on version 7 ([#380](https://github.com/metonym/svelte-highlight/issues/380))
- events are callback props that get the payload itself, so `on:highlight` with `e.detail.highlighted` is now `onhighlight` with `e.highlighted`; a leftover `on:` listener never runs, without an error
- slots are snippets, and `MarkdownStream`'s `text` slot is now `prose`; content with a leftover `slot="..."` doesn't render, without an error
- `HighlightAuto` is the former `HighlightAutoLazy`, which loads only the grammars it needs and renders plain text on the server; the old one is now `svelte-highlight/HighlightAutoSync.svelte`
- rename `wrapLines` to `wrap` on `LineNumbers`, and `text` to `label` on `CopyButton` and `WrapToggle`
- remove `HighlightSvelte`; use `Highlight` with `svelte-highlight/languages/svelte`
- remove `highlightedLines` and `hideBorder` from `LineNumbers`; use `lineStates` and `--border-color="transparent"`
- remove `bind:scopeClass` from `HighlightStyle`, `bind:revealed` and `bind:total` from `Typewriter`, and `getCode()` from `HighlightEditable`
- remove `HighlightDiff`'s `nextChange()`, `prevChange()`, `expandAll()`, `collapseAll()`, `decideAll()`, `getResult()` and `getPatch()`; use its `diff` controller
- type the components as `Component`, and remove the `*Events` and `*Slots` types

**Features**

- `DiffFileList` follows later changes to `root` and `rootMargin`

**Fixes**

- `HighlightStream` calls `onhighlight` once when it mounts, not twice
- `FileTabs` uses the same ids on the server and in the browser

**Performance**

- importing `HighlightAuto` adds 79 KB gzipped instead of 446 KB
- `DiffView` no longer renders rows again while the same rows are in range (about 6% faster scrolling on a 50,000-line diff)

## [7.28.6](https://github.com/metonym/svelte-highlight/releases/tag/v7.28.6) - 2026-12-30

**Fixes**

- `AnsiOutput`, `CodeWindow`, `FileTabs`, `HighlightStyle` and `MarkdownStream` keep their own class when `class` is `undefined`, which removed it and the styles that depend on it ([#724](https://github.com/metonym/svelte-highlight/pull/724))

## [7.28.5](https://github.com/metonym/svelte-highlight/releases/tag/v7.28.5) - 2026-12-29

**Fixes**

- `bash` styles every comment, not only one at the start of the input, and `ini` styles numbers; `shell` and `crontab` had the `bash` bug too ([#721](https://github.com/metonym/svelte-highlight/pull/721))
- about 75 custom grammars recognize comments, numbers, strings and keywords they missed, such as nested block comments in `dafny`, `odin`, `v` and `wgsl` ([#721](https://github.com/metonym/svelte-highlight/pull/721))
- titles and variables in 16 custom grammars, such as `fish`, `prisma` and `svelte`, get a color with the `css-highlights` engine and styled tokens ([#721](https://github.com/metonym/svelte-highlight/pull/721))
- `AnsiOutput`, `HighlightEditable`, `HighlightStream`, `HighlightVirtual` and `Typewriter` keep code left to right inside `dir="rtl"`, which moved a line's trailing punctuation to its start ([#721](https://github.com/metonym/svelte-highlight/pull/721))
- `AnsiOutput` renders without `text`, and `HighlightStream`, `MarkdownStream` and `HighlightEditable` render `null` or a number, which threw ([#721](https://github.com/metonym/svelte-highlight/pull/721))
- every optional prop accepts `undefined` under `exactOptionalPropertyTypes` ([#721](https://github.com/metonym/svelte-highlight/pull/721))

## [7.28.4](https://github.com/metonym/svelte-highlight/releases/tag/v7.28.4) - 2026-12-28

**Fixes**

- `svelte-highlight/dom` loads on Safari before 16.4, which rejects lookbehind in a regex ([#720](https://github.com/metonym/svelte-highlight/pull/720))
- `applyReview`, `toUnifiedPatch` and `applyEdits` take files over 125,000 lines, which threw a `RangeError` in Chrome and Node ([#720](https://github.com/metonym/svelte-highlight/pull/720))
- the worker highlighter loads a grammar again after a failed load, which left that language broken until the page reloaded ([#720](https://github.com/metonym/svelte-highlight/pull/720))
- the `Typewriter` and `DiffView` carets keep blinking under `prefers-reduced-motion`, as `HighlightStream`'s does ([#720](https://github.com/metonym/svelte-highlight/pull/720))

## [7.28.3](https://github.com/metonym/svelte-highlight/releases/tag/v7.28.3) - 2026-12-27

**Fixes**

- `DiffView` and `DiffFileList` compile with Svelte 3 and 4; since 7.24.0, importing anything from `svelte-highlight` failed to build there
- `createEditor` with `readonly` blocks typing, deleting and undo, which still changed the text and called `onChange` ([#718](https://github.com/metonym/svelte-highlight/pull/718))
- `parseEdits` reads a whole file from a fenced block, not only its first line, and allows fences longer than three backticks ([#716](https://github.com/metonym/svelte-highlight/pull/716))
- `parsePatch` and `parseEdits` keep removed lines that start with `-- ` and added lines that start with `++ `, which they read as file headers ([#717](https://github.com/metonym/svelte-highlight/pull/717))

## [7.28.2](https://github.com/metonym/svelte-highlight/releases/tag/v7.28.2) - 2026-12-26

**Fixes**

- `HighlightEditable` and `createEditor` keep the editor in sync when you type over all of a one-line document in Chromium, which reversed the typed text and left the old text on the first line after `code` was set from outside ([#700](https://github.com/metonym/svelte-highlight/issues/700))

## [7.28.1](https://github.com/metonym/svelte-highlight/releases/tag/v7.28.1) - 2026-12-15

**Fixes**

- register the grammars a highlight.js language requires, so `shell`, `dockerfile`, `erb`, `markdown` and 18 others highlight their embedded languages when imported alone; markdown now colors inline HTML, as highlight.js does ([#689](https://github.com/metonym/svelte-highlight/issues/689))
- `HighlightStream` with `virtualize` and `HighlightVirtual` no longer force a layout on every streamed chunk and scroll event (forced layouts on the docs home page went from about 908 to 419) ([#685](https://github.com/metonym/svelte-highlight/issues/685))

## [7.28.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.28.0) - 2026-12-15

**Features**

- upgrade highlight.js to 11.13.0, which adds the `github-adaptive`, `ice`, `paper`, `tears-of-the-wild` and four `night-coder-*` styles and fixes ReDoS in about 20 grammars; Coq is now named Rocq, with a `rocq` alias ([#668](https://github.com/metonym/svelte-highlight/issues/668))
- keep `light-dark()` colors in a `ThemePalette`, so `github-adaptive` has a background and follows the page's color scheme ([#668](https://github.com/metonym/svelte-highlight/issues/668))
- convert highlight.js 11.13's Markdown and YAML callbacks in the engine instead of dropping them, so fences, links, anchors and long keys highlight as they do upstream ([#668](https://github.com/metonym/svelte-highlight/issues/668))

**Fixes**

- `loadLanguage` imports each grammar by a literal path, so it works in apps bundled with Bun, which threw `LanguageLoadError` for every name ([#676](https://github.com/metonym/svelte-highlight/issues/676))
- let optional props and event fields accept `undefined`, so apps with `exactOptionalPropertyTypes` can pass a value that may be undefined, such as `label={maybeLabel}` ([#674](https://github.com/metonym/svelte-highlight/issues/674))

## [7.27.1](https://github.com/metonym/svelte-highlight/releases/tag/v7.27.1) - 2026-11-26

**Fixes**

- inline `LangTag` and `LineNumbers`' badge styles instead of importing `langtag.css`, which 404'd in dev when vite-plugin-svelte prebundled the package (SvelteKit) ([#663](https://github.com/metonym/svelte-highlight/issues/663))

**Performance**

- `HighlightEditable` skips the line rewrite and caret restore when the browser's own edit already matches the repaint, about 4 in 5 keystrokes, so typing no longer slows down as fast with document size (`onInput` 38.9 ms to 10.9 ms at 1,000 lines on 4x CPU throttling) ([#662](https://github.com/metonym/svelte-highlight/issues/662))

## [7.27.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.27.0) - 2026-11-22

**Features**

- add `svelte-highlight/styled-tokens`: `styleTokens` and `createTokenStyler` resolve a theme per token with no CSS, giving each token its color, background, bold, italic, underline and strikethrough, for terminals, canvas, PDF and native views ([#643](https://github.com/metonym/svelte-highlight/issues/643))
- add `toAnsi` to `svelte-highlight/styled-tokens`, which prints styled tokens with true-color terminal escapes ([#653](https://github.com/metonym/svelte-highlight/issues/653))
- add `HighlightTokens`, which renders styled tokens only through your `line` or `children` snippet, so it works with Svelte 5.59's custom renderers as well as the DOM; import it from `svelte-highlight/HighlightTokens.svelte` (Svelte 5 only) ([#645](https://github.com/metonym/svelte-highlight/issues/645))
- add `svelte-highlight/dom` for plain pages: `highlightAll` highlights every `pre code[class*="language-"]` in place, loading each grammar from its class, and `highlight` is the action as a plain function ([#644](https://github.com/metonym/svelte-highlight/issues/644))
- add `paintHighlights` to `svelte-highlight/dom`, the `css-highlights` engine without a component ([#656](https://github.com/metonym/svelte-highlight/issues/656))
- add a `<shl-code>` web component, defined with `defineHighlightElement` from `svelte-highlight/element` ([#646](https://github.com/metonym/svelte-highlight/issues/646))
- export `languageNameForPath` from `svelte-highlight/diff-languages` ([#653](https://github.com/metonym/svelte-highlight/issues/653))

**Fixes**

- make every `ThemePalette` paint the same colors as its theme CSS (111 of 348 didn't): `title.class.inherited` now falls back through `title.class`, agate's `inherit` color carries over, the cybertopia themes resolve their `:root` variables, and pojoaque and brown-paper keep their background color ([#652](https://github.com/metonym/svelte-highlight/issues/652))
- keep a theme's `:root` variables when `HighlightStyle` scopes theme CSS, and read them in the `css-highlights` engine, so the cybertopia themes have colors there ([#652](https://github.com/metonym/svelte-highlight/issues/652))
- measure `DiffView`'s line height on mount instead of throwing, so its rows follow a page's own line height ([#655](https://github.com/metonym/svelte-highlight/issues/655))

**Documentation**

- add `spec/ENGINE.md`, a specification of the engine for other hosts, and `spec/corpus.json`, a conformance corpus the engine is tested against ([#657](https://github.com/metonym/svelte-highlight/issues/657))
- add a "Without Svelte" section to the docs site, with live `highlightAll`, `<shl-code>` and terminal demos ([#654](https://github.com/metonym/svelte-highlight/issues/654))
- add examples: `cdn` (no bundler), `terminal` and `opentui` (Svelte custom renderers), and `rust` (the engine in QuickJS, passing the corpus) ([#644](https://github.com/metonym/svelte-highlight/issues/644)) ([#653](https://github.com/metonym/svelte-highlight/issues/653)) ([#658](https://github.com/metonym/svelte-highlight/issues/658)) ([#659](https://github.com/metonym/svelte-highlight/issues/659))

## [7.26.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.26.0) - 2026-11-22

**Features**

- render `HighlightEditable`'s tokens on the server, and keep that markup on mount instead of repainting it; add `prerenderEditor` and a `prerendered` option to `createEditor` in `svelte-highlight/editable` ([#635](https://github.com/metonym/svelte-highlight/issues/635))
- server-render `HighlightVirtual`'s first 100 lines highlighted, and the rest as plain text, so a page no longer flashes from plain to highlighted code on hydration
- server-render the first files of a `DiffFileList`, down to about a screen and a half, instead of empty placeholders, and apply a language given directly before mount

**Fixes**

- highlight `MarkdownStream` fences on the first render, including on the server, when `resolveLanguage` returns a grammar directly rather than a promise

## [7.25.2](https://github.com/metonym/svelte-highlight/releases/tag/v7.25.2) - 2026-11-21

**Performance**

- load `Highlight`'s `css-highlights` painting only when it's used, so pages on the default `"dom"` engine bundle less (29,047 B to 28,666 B gzipped for a page with only `<Highlight>`) ([#639](https://github.com/metonym/svelte-highlight/issues/639))

## [7.25.1](https://github.com/metonym/svelte-highlight/releases/tag/v7.25.1) - 2026-11-21

**Fixes**

- keep light-only rules out of `HighlightStyle`'s dark mode when `light` and `dark` are style strings and `mode` is a selector: github's bold headings and diff backgrounds no longer show under zenburn ([#634](https://github.com/metonym/svelte-highlight/issues/634))
- switch only colors with `light-dark()` for `ThemePalette` pairs, so bold, italic and decoration apply again, and light-only variables no longer apply in dark mode ([#637](https://github.com/metonym/svelte-highlight/issues/637))
- start each `[data-shl-theme]` element with every variable unset in `themes/base.css`, so scoped themes don't inherit each other's variables ([#637](https://github.com/metonym/svelte-highlight/issues/637))

## [7.25.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.25.0) - 2026-11-21

**Features**

- add custom `abap` language
- add custom `antlr` language
- add custom `apex` language
- add custom `cobol` language
- add custom `cython` language
- add custom `fluent` language
- add custom `freemarker` language
- add custom `httpfile` language
- add custom `lex` language
- add custom `meson` language
- add custom `metal` language
- add custom `mlir` language
- add custom `po` language
- add custom `riscv` language
- add custom `robotframework` language
- add custom `sshconfig` language
- add custom `yacc` language
- add aliases to existing languages: `cuda`, `cu` and `cuh` (cpp), `rocq` (coq), `njk` and `nunjucks` (jinja), `emacs-lisp` and `elisp` (lisp), `mustache` (handlebars), `vimscript` and `viml` (vim), `shellscript` (bash), `objective-c` (objectivec), `systemverilog` (verilog), `wolfram` (mathematica), `jsonl` and `ndjson` (json)

**Fixes**

- highlight the `generics` attribute of a Svelte `<script>` as TypeScript, and style the name of a generic snippet
- keep Svelte `{#each}` bindings before a key plain
- highlight Angular block parameters and `@let` values
- recognize newer syntax in `csharp` (C# 14), `dart`, `kotlin`, `php` (8.4), `pgsql`, `mojo`, `roc`, `solidity`, `zig`, `nextflow` and `uiua`
- recognize newer shipping CSS properties, such as `position-area`, `text-box` and `font-width`
- improve auto-detection for `apex`, `antlr`, `cobol`, `meson` and `robotframework`

## [7.24.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.24.0) - 2026-11-21

**Features**

- add `HighlightDiff`, `DiffFileList`, `DiffView`, `DiffMinimap` and `DiffStats`, and the `svelte-highlight/diff`, `svelte-highlight/diff-edits` and `svelte-highlight/diff-controller` modules (experimental)
- add `CodeToolbar`, `ToolbarButton` and `WrapToggle`, and an `absolute` prop to `CopyButton`
- add an `engine="css-highlights"` option and a `theme` prop to `Highlight`
- add `HighlightAutoLazy` and `svelte-highlight/auto-detect` for lazy language detection
- add `createEditor` (`svelte-highlight/editable`) for use without Svelte
- add `createStreamView` (`svelte-highlight/stream`, `svelte-highlight/stream.css`) for use without Svelte
- make every scrollable code block a focusable, named region, with a `label` prop
- add an `errorText` prop to `CopyButton`, and announce copies in a status region
- add a `--titlebar-line-height` variable to `CodeWindow`

**Fixes**

- resolve compound and descendant theme rules in `HighlightEditable`'s `css-highlights` engine
- return `"dom"` from `resolvedEngine()` until the first CSS paint
- fix what axe flags for WCAG 2.1 A and AA in every component
- keep descenders in `CodeWindow` and `DiffFileList` titles under `line-height: 1`

**Notes**

- With `theme`, `HighlightEditable`'s `css-highlights` names change from `hljs-<id>-<scope>` to `hljs-<id>-c<n>`. The editor now writes its own `::highlight()` rules.

## [7.23.2](https://github.com/metonym/svelte-highlight/releases/tag/v7.23.2) - 2026-11-15

**Fixes**

- keep styling on colon-separated SGR sequences in `parseAnsi` and `AnsiOutput`
- keep the style tag literal out of `HighlightEditable`

## [7.23.1](https://github.com/metonym/svelte-highlight/releases/tag/v7.23.1) - 2026-10-07

**Fixes**

- use `.js` extensions in generated language and style index imports
- shrink generated grammars and themes

## [7.23.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.23.0) - 2026-10-06

**Features**

- add `tokenizeAhead` to `HighlightVirtual`
- center search matches when `HighlightVirtual` jumps (`scrollToLine` `align`)

**Fixes**

- recognize code fences on CRLF lines
- stop an open fence's code from pinning every buffer
- copy rather than truncate events `replace()` didn't re-parse
- fire `windowchange` after the new rows render
- repaint `css-highlights` lines an edit re-tokenized
- drop `HighlightStyle` registry keys with no owners
- strip tags before decoding entities in tokenized search lines
- scale the engine loop guard with input length

**Performance**

- cut memory and work in `TokenizedDocument`, stream sessions, and fence splitting
- paint only changed lines/segments in `HighlightEditable`, `AnsiOutput`, and `MarkdownStream`
- speed up search, text-diff, and engine hot paths (`escapeHtml`, `nextMatch`, keyword processing)
- trim ANSI parse/color work and scoped CSS rewriting

## [7.22.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.22.0) - 2026-09-21

**Features**

- add `MarkdownStream` for multi-fence chat output
- add a `titlebar` slot to `CodeWindow`
- add custom `alloy` language
- add custom `asymptote` language
- add custom `blockdiag` language
- add custom `bsv` language
- add custom `casbin` language
- add custom `choicescript` language
- add custom `dafny` language
- add custom `dbml` language
- add custom `dialog` language
- add custom `fstar` language
- add custom `gnuplot` language
- add custom `harlowe` language
- add custom `likec4` language
- add custom `nextflow` language
- add custom `nomnoml` language
- add custom `openfga` language
- add custom `pikchr` language
- add custom `spade` language
- add custom `spicedb` language
- add custom `tlaplus` language
- add custom `veryl` language
- add custom `wdl` language

**Fixes**

- force LTR code text under `dir=rtl` containers
- keep `CodeWindow` title clear of the chrome
- give `CodeWindow`'s truncated title a native tooltip

## [7.21.1](https://github.com/metonym/svelte-highlight/releases/tag/v7.21.1) - 2026-09-11

**Fixes**

- improve highlighting across 120+ grammars (core languages and custom grammars)
- brighten low-contrast comment colors in six custom style pairs

## [7.21.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.21.0) - 2026-09-07

**Features**

- add `highlightFence` and `parseMeta` for Markdown/MDX code fences
- add `onSummary` callback to `highlightStatic`
- allow `langtag` in statically-rendered `Highlight` usages
- add `wrap` prop for pre-wrapped long lines
- add `wrap` prop to `AnsiOutput`
- add `lineStates` for added/removed/focus line decoration on `LineNumbers`
- accept pre-split `lines` / `lineCount` on `LineNumbers` for windowed rendering
- add word-granularity reveal to `Typewriter`
- dispatch `progress` and expose bindable `revealed` / `total` on `Typewriter`
- publish `svelte-highlight/typewriter-units` as a subpath export
- add `readonly` prop to `HighlightEditable`
- expose `secondBest` in `HighlightAuto`'s `highlight` event
- add `windowchange` and `scrollToLine` to `HighlightVirtual`
- dispatch `windowchange` from `HighlightStream` `virtualize`
- mark `HighlightStream` busy and announce completion
- show an overflow fade on `FileTabs` and keep the active tab in view
- add `nonce` prop to `HighlightStyle` for CSP
- add `createAnsiSession` for incremental ANSI parsing
- add `StreamSession#replace` for mid-stream edits
- add `TokenizedDocument.checkpointCount()`
- add `validatePalette` and export `ROLE_SCOPES` from `svelte-highlight/theme`
- improve TextMate theme import (`semanticTokenColors`, warnings, starter scopes)
- emit `color-scheme` on the single-palette path
- accept grammar `source` and return `warnings` from `fromHighlightJs`
- reject `loadLanguage` with a typed `LanguageLoadError`
- add custom `baml` language
- add custom `bend` language
- add custom `bitbake` language
- add custom `blueprint` language
- add custom `bpftrace` language
- add custom `bqn` language
- add custom `c3` language
- add custom `cisco` language
- add custom `civet` language
- add custom `codeql` language
- add custom `crontab` language
- add custom `csv` language
- add custom `djot` language
- add custom `dtrace` language
- add custom `ejs` language
- add custom `gbnf` language
- add custom `gdshader` language
- add custom `gotmpl` language
- add custom `graphviz` language
- add custom `haproxy` language
- add custom `helm` language
- add custom `hocon` language
- add custom `imba` language
- add custom `ink` language
- add custom `kcl` language
- add custom `kconfig` language
- add custom `koka` language
- add custom `kv` language
- add custom `ldscript` language
- add custom `log` language
- add custom `lookml` language
- add custom `markdoc` language
- add custom `modelfile` language
- add custom `org` language
- add custom `plantuml` language
- add custom `plsql` language
- add custom `powerquery` language
- add custom `raku` language
- add custom `regex` language
- add custom `renpy` language
- add custom `roc` language
- add custom `ron` language
- add custom `rpmspec` language
- add custom `shaderlab` language
- add custom `slint` language
- add custom `smithy` language
- add custom `snort` language
- add custom `structurizr` language
- add custom `systemd` language
- add custom `textproto` language
- add custom `tsq` language
- add custom `tsql` language
- add custom `turtle` language
- add custom `typespec` language
- add custom `uiua` language
- add custom `unison` language
- add custom `vcl` language
- add custom `verse` language
- add custom `yang` language
- add custom `yara` language
- add custom `yarnspinner` language

**Fixes**

- fall back to a plain light value under `light-dark()`
- size the `LineNumbers` gutter in `em`
- use logical properties for the `LineNumbers` gutter
- hide the `LineNumbers` gutter from assistive technology
- insert dropped text as plain text in `HighlightEditable`
- let Escape then Tab leave `HighlightEditable`
- warn when a scope token isn't a valid CSS class name
- fall back to the auto-hash when `scopeClass` is empty
- dispatch `on:highlight` for empty code, once per change
- pin `white-space` in `HighlightVirtual` and `HighlightStream` virtualize mode
- keep `FileTabs` `active` in sync with `files`
- skip DCS, APC, PM, SOS, and single-character ANSI escapes
- allow only `http`, `https`, and `mailto` in OSC 8 hyperlinks

**Performance**

- use `StreamSession#replace` in `HighlightStream` for mid-buffer edits
- use `createAnsiSession` for `AnsiOutput` appends
- resume the live stream preview from a mid-line checkpoint

## [7.20.1](https://github.com/metonym/svelte-highlight/releases/tag/v7.20.1) - 2026-09-06

**Performance**

- step incremental parses through a loaded document
- scan `splitLines` by index instead of per character

## [7.20.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.20.0) - 2026-08-30

**Features**

- add custom `agda` language
- add custom `cel` language
- add custom `datalog` language
- add custom `fennel` language
- add custom `idris` language
- add custom `jmespath` language
- add custom `jsonata` language
- add custom `lean` language
- add custom `purescript` language
- add custom `racket` language
- add custom `splunk` language
- add custom `vrl` language

## [7.19.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.19.0) - 2026-08-25

**Features**

- add custom `angular` language
- add custom `assemblyscript` language
- add custom `cedar` language
- add custom `earthfile` language
- add custom `esql` language
- add custom `hurl` language
- add custom `jinja` language
- add custom `kdl` language
- add custom `luau` language
- add custom `mermaid` language
- add custom `mojo` language
- add custom `polar` language
- add custom `surrealql` language
- add custom `traceql` language
- add custom `tsrx` language
- add custom `wit` language
- add custom `alebrije` dark and light styles
- add custom `alpenglow` dark and light styles
- add custom `amaranth` dark and light styles
- add custom `anaglyph` dark and light styles
- add custom `bakelite` dark and light styles
- add custom `blacklight` dark and light styles
- add custom `celadon` dark and light styles
- add custom `cochineal` dark and light styles
- add custom `cobalt` dark and light styles
- add custom `cross-process` dark and light styles
- add custom `cyanotype` dark and light styles
- add custom `dusk` dark and light styles
- add custom `fauve` dark and light styles
- add custom `ferrofluid` dark and light styles
- add custom `flint` dark and light styles
- add custom `foxfire` dark and light styles
- add custom `gamboge` dark and light styles
- add custom `haar` dark and light styles
- add custom `hojicha` dark and light styles
- add custom `kintsugi` dark and light styles
- add custom `letterpress` dark and light styles
- add custom `lichen` dark and light styles
- add custom `lumen` dark and light styles
- add custom `mandarinfish` dark and light styles
- add custom `memphis` dark and light styles
- add custom `motherboard` dark and light styles
- add custom `nacre` dark and light styles
- add custom `peat` dark and light styles
- add custom `pitaya` dark and light styles
- add custom `scoria` dark and light styles
- add custom `selenite` dark and light styles
- add custom `strelitzia` dark and light styles
- add custom `sumi` dark and light styles
- add custom `suminagashi` dark and light styles
- add custom `terrazzo` dark and light styles
- add custom `thermal` dark and light styles
- add custom `tidepool` dark and light styles
- add custom `tourmaline` dark and light styles
- add custom `tropicalia` dark and light styles
- add custom `uranium` dark and light styles
- add custom `urushi` dark and light styles
- add custom `verdigris` dark and light styles
- add custom `vitriol` dark and light styles
- add custom `wet-plate` dark and light styles
- add custom `woad` dark and light styles

## [7.18.2](https://github.com/metonym/svelte-highlight/releases/tag/v7.18.2) - 2026-08-24

**Fixes**

- drop Zig `usingnamespace`, `async`, and `await` keywords
- recognize Nushell `export-env` and `hide-env`
- convert Mathematica's builtin-symbol word-list guard to IR
- convert G-code's letter-boundary callback to IR

## [7.18.1](https://github.com/metonym/svelte-highlight/releases/tag/v7.18.1) - 2026-08-24

**Fixes**

- zero runtime dependencies (dropped `magic-string`)

## [7.18.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.18.0) - 2026-08-15

**Features**

- add `easing` prop to `Typewriter` for custom reveal pacing

**Fixes**

- keep `Typewriter` caret color theme-consistent during unit reveal
- stop auto-skipping `Typewriter` and `HighlightStream` caret animation on `prefers-reduced-motion`

**Performance**

- collapse `escapeHtml` to a single regex pass
- scan `diffText` prefix/suffix by char code
- grow `HighlightEditable` completed lines with `push`, not `concat`
- avoid a guard-closure allocation on engine cache hits
- stop round-tripping 256-color ANSI through a hex string
- scan `tokenizeTypewriter` by char code
- peel the first-line check out of the sealed-chunk HTML loop

## [7.17.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.17.0) - 2026-08-12

**Features**

- add `virtualize` prop to `HighlightStream` for windowed rendering
- upgrade `highlight.js` to version [11.12.0](https://github.com/highlightjs/highlight.js/releases/tag/11.12.0)
- add custom `cql` language
- add custom `flux` language
- add custom `prql` language

## [7.16.2](https://github.com/metonym/svelte-highlight/releases/tag/v7.16.2) - 2026-07-30

**Performance**

- checkpoint incremental tokenization every 32 lines instead of every line
- append sealed `HighlightStream` chunks without an O(c) spread copy
- avoid rebuilding completed `HighlightStream` HTML every frame
- O(delta) DOM paint for pure appends in `HighlightEditable`

## [7.16.1](https://github.com/metonym/svelte-highlight/releases/tag/v7.16.1) - 2026-07-27

**Performance**

- make the `Typewriter` fallback split incremental
- read `HighlightEditable` caret offsets from line lengths
- cache reopen tags across line breaks in `extendLines`
- binary-search ranges for single-line `HighlightEditable` repaints
- resolve preprocessor match line numbers lazily
- memoize missing closing tags in the JSX guard
- use a `Set` for `LineNumbers` highlighted-line lookups
- defer guard closure allocation to cache misses
- repaint `css-highlights` in one linear sweep

## [7.16.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.16.0) - 2026-07-19

**Features**

- replace highlight.js runtime with an original highlight engine
- compile themes to palettes with CSS-variable theming
- expose the scope-event stream as a public API
- add `HighlightVirtual` for windowed rendering of huge documents
- add `defineTheme`, `extendTheme`, and a TextMate importer
- add custom `gdscript` language
- add custom `heex` language
- add custom `sparql` language

**Fixes**

- stop `HighlightVirtual`'s class and sizer from leaking
- scope sub-language continuation state to its own occurrence
- balance nested delimiters in string interpolation
- recognize Vue longhand directive arguments
- highlight Zig function names and bound fn-name matches
- highlight WGSL unsigned-integer number suffixes
- don't shadow Pug control-flow keywords with the tag rule
- recognize Razor implicit control-flow blocks
- recognize Marko concise class/id shorthand and `else-if` hyphen form
- don't mistake email addresses for Blade directives
- handle escaped quotes in Blade strings
- recognize Rego function-style rule heads
- fix PromQL grouping labels and subquery resolution
- don't mistag Nickel let-bound names as record fields
- don't mistake Cypher map values for node labels
- don't tag Solidity inheritance lists as titles
- highlight Solidity hex literals with underscores
- don't swallow a trailing hyphen into Svelte stores
- highlight parameterless HLSL attributes
- stop HLSL semantics matching ternary/switch colons
- make Typst strong/emphasis respect the whitespace rule
- recognize bare Typst `#{ }` code blocks
- balance nested braces in Templ legacy script blocks
- recognize Just recipe params with function-call defaults
- style Astro's closing frontmatter fence
- highlight Caddy multi-address site headers
- stop Nushell `def-env` from corrupting the title match
- highlight compound LogQL durations
- keep MDX JSX tags open through a `>` inside `{...}`
- don't mistake a Prisma field named `type` for a declaration

## [7.15.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.15.0) - 2026-07-10

**Features**

- add `HighlightStream` for incrementally streamed code
- add experimental CSS Custom Highlight engine for `HighlightEditable`
- add `transform` hook to `CopyButton`
- handle OSC, carriage returns, and more SGR in `parseAnsi`

**Fixes**

- make the `highlight` action idempotent and reversible
- coerce non-string `code` before highlighting
- recompute `HighlightStyle` scope class on theme change
- re-highlight `HighlightEditable` when language changes
- hand off `HighlightStyle`'s `<style>` tag when its owner unmounts
- modernize WGSL grammar for the current spec

**Performance**

- reveal `Typewriter` units without per-tick retokenization
- repaint only changed lines in `HighlightEditable`
- track selection only while `HighlightEditable` is focused
- store `HighlightEditable` history as slice diffs
- read `HighlightEditable`'s code via `textContent`, not `innerText`

## [7.14.1](https://github.com/metonym/svelte-highlight/releases/tag/v7.14.1) - 2026-07-06

**Fixes**

- revert shared highlighter implementation
- fix published `sideEffects` globs to match the packaged file layout
- export pure JavaScript modules with a default condition
- preserve multi-line highlight spans in `LineNumbers`
- size the `LineNumbers` gutter using the final line number
- remove lookbehind regexes for older-engine compatibility
- improve `svelte` grammar for dotted and typed rune calls
- improve `solidity` grammar for the `mulmod` builtin
- improve `kql` grammar for dotted hint keywords
- improve `zig` grammar for `anyopaque` and duplicate `fn` handling
- improve `just` grammar to emit v11 scopes for directives
- improve `astro` grammar by anchoring frontmatter to the document start
- improve `hcl` grammar by matching heredoc delimiters exactly

## [7.14.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.14.0) - 2026-07-02

**Features**

- add zero-runtime `svelte-highlight/static` preprocessor
- fill in unstyled scopes using a corpus-mined similarity map
- sub-highlight fenced javascript/css/html blocks in `mdx`
- add custom `jq` language
- add custom `kql` language
- add custom `logql` language
- add custom `rego` language
- add custom `dax` language
- add custom `typst` language
- add custom `rst` language
- add custom `templ` language
- add custom `hlsl` language
- add custom `just` language

**Fixes**

- improve `fish` grammar for bare command substitution
- improve `nushell` grammar for interpolated and raw strings
- improve `gleam` grammar for pipe and concat operators
- improve `v` grammar for comptime keywords and optional types
- improve `zig` grammar for optional and error-union type prefixes
- improve `solidity` grammar for constructor/fallback/receive
- improve `rescript` grammar for let rec titles and JSX support
- improve `move` grammar for test attributes and module path highlighting
- improve `cairo` grammar for macros and starknet syscalls
- improve `clarity` grammar for tx-sender/contract-caller/chain-state built-ins
- improve `vyper` grammar for byte-strings and declaration names
- improve `prisma` grammar for `//` and `///` comment syntax
- improve `wgsl` grammar for address-space keywords and builtins
- improve `bicep` grammar for declaration name titles
- improve `caddy` grammar for nested sub-directive keywords
- improve `bibtex` grammar for citation key titles
- improve `nickel` grammar for record keys and variable-%-count strings
- improve `pkl` grammar for triple-quoted pound strings and dotted annotations
- improve `dhall` grammar for lambda syntax
- improve `jsonnet` grammar for field-visibility operators and verbatim strings
- improve `cue` grammar for constraint operators, byte strings, and optional marker
- improve `hcl` grammar for self-nesting interpolation
- improve `dotenv` grammar for bash-style parameter expansion defaults
- improve `toml` grammar for quoted keys
- improve `d2` grammar for nested style properties and multi-board keywords
- improve `groq` grammar for pipe/logical operators and projection keys
- improve `promql` grammar for operators, bare metrics, and `@` modifier
- improve `cypher` grammar for built-in functions and backtick identifiers
- improve `razor` grammar for brace-depth-aware code blocks
- improve `pug` grammar for buffered comments and code lines
- improve `liquid` grammar for opaque comment tags
- improve `blade` grammar for PHP variables/strings and `@php` blocks
- improve `mdx` grammar for multi-line import/export statements and tsx fence support
- improve `vue` grammar for custom `v-*` directives
- improve `svelte` grammar for bare `$store` references
- improve `html` grammar for CDATA sections and textarea/title raw text
- improve `marko` grammar for concise syntax and implicit bindings
- drop CSS declarations unconditionally overridden later in the same theme

## [7.13.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.13.0) - 2026-06-26

**Features**

- add `use:highlight` Svelte action
- add `HighlightEditable`
- add `CodeWindow`
- add `Typewriter`
- add `AnsiOutput`
- add `FileTabs`
- add `loadLanguage` dynamic language loader
- support light/dark theme switching in `HighlightStyle`

## [7.12.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.12.0) - 2026-06-23

**Features**

- add `CopyButton`
- add focus mode to dim/blur un-highlighted lines
- add `HighlightStyle` for scoped themes
- expose and document container CSS variables
- support font size style prop in `LangTag`
- add custom `bibtex` language
- add custom `bicep` language
- add custom `blade` language
- add custom `caddy` language
- add custom `cairo` language
- add custom `clarity` language
- add custom `cue` language
- add custom `cypher` language
- add custom `d2` language
- add custom `dhall` language
- add custom `dotenv` language
- add custom `fish` language
- add custom `gleam` language
- add custom `groq` language
- add custom `hcl` language
- add custom `json5` language
- add custom `jsonc` language
- add custom `jsonnet` language
- add custom `liquid` language
- add custom `move` language
- add custom `nickel` language
- add custom `nushell` language
- add custom `odin` language
- add custom `pkl` language
- add custom `promql` language
- add custom `prisma` language
- add custom `pug` language
- add custom `razor` language
- add custom `rescript` language
- add custom `solidity` language
- add custom `starlark` language
- add custom `toml` language
- add custom `v` language
- add custom `vyper` language
- add custom `wgsl` language
- add custom `zig` language

## [7.11.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.11.0) - 2026-06-07

**Features**

- add custom `vue` language
- add custom `mdx` language
- add custom `marko` language

**Fixes**

- inline theme background images in generated `highlight.js` styles

## [7.10.1](https://github.com/metonym/svelte-highlight/releases/tag/v7.10.1) - 2026-06-02

**Fixes**

- fix custom `svelte` grammar for TypeScript in script blocks and markup

## [7.10.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.10.0) - 2026-06-02

**Features**

- add custom `html` language
- add custom `svelte` language
- add custom `astro` language

**Fixes**

- support `langtag` usage with `LineNumbers`

## [7.9.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.9.0) - 2025-10-21

**Features**

- add `languageNames` prop to `HighlightAuto` to allow a subset of languages
- update `languageName` in `LangTag` to use `LanguageName` utility type
- export `LanguageName` utility type

## [7.8.4](https://github.com/metonym/svelte-highlight/releases/tag/v7.8.4) - 2025-08-31

**Fixes**

- export `LanguageType` utility type

## [7.8.3](https://github.com/metonym/svelte-highlight/releases/tag/v7.8.3) - 2025-04-01

**Fixes**

- remove `@ts-check` comments

## [7.8.2](https://github.com/metonym/svelte-highlight/releases/tag/v7.8.2) - 2024-12-27

**Fixes**

- update docs on `pnpm` usage

## [7.8.1](https://github.com/metonym/svelte-highlight/releases/tag/v7.8.1) - 2024-12-25

**Fixes**

- upgrade `highlight.js` to version [11.11.1](https://github.com/highlightjs/highlight.js/releases/tag/11.11.1)

## [7.8.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.8.0) - 2024-12-15

**Features**

- upgrade `highlight.js` to version [11.11.0](https://github.com/highlightjs/highlight.js/releases/tag/11.11.0)

**Fixes**

- optimize preprocessed CSS StyleSheets

## [7.7.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.7.0) - 2024-07-15

**Features**

- upgrade `highlight.js` to version [11.10.0](https://github.com/highlightjs/highlight.js/releases/tag/11.10.0)

## [7.6.1](https://github.com/metonym/svelte-highlight/releases/tag/v7.6.1) - 2024-05-15

**Fixes**

- avoid self-closing tag in `LineNumbers` to address Svelte 5 warning

## [7.6.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.6.0) - 2024-02-05

**Features**

- add `--langtag-top`, `--langtag-right` style props

## [7.5.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.5.0) - 2024-02-01

**Features**

- add `--langtag-padding` style prop

## [7.4.8](https://github.com/metonym/svelte-highlight/releases/tag/v7.4.8) - 2024-01-04

**Fixes**

- add missing `exports` to allow importing from `svelte-highlight/styles` and `svelte-highlight/languages`

## [7.4.7](https://github.com/metonym/svelte-highlight/releases/tag/v7.4.7) - 2023-12-28

**Fixes**

- use `declare const` for `languages` and `styles` type definitions

## [7.4.6](https://github.com/metonym/svelte-highlight/releases/tag/v7.4.6) - 2023-12-16

**Fixes**

- fix `./*.svelte` mapping; use `import` specifier instead of `svelte`

## [7.4.5](https://github.com/metonym/svelte-highlight/releases/tag/v7.4.5) - 2023-12-16

**Fixes**

- map `./*.svelte` files correctly in `package.json` exports

## [7.4.4](https://github.com/metonym/svelte-highlight/releases/tag/v7.4.4) - 2023-12-16

**Fixes**

- add `types` to exports map in `package.json`
- optimize generated CSS using `cssnano`

## [7.4.3](https://github.com/metonym/svelte-highlight/releases/tag/v7.4.3) - 2023-12-16

**Fixes**

- add `svelte` entry point to exports map in `package.json` to address Vite development warning

## [7.4.2](https://github.com/metonym/svelte-highlight/releases/tag/v7.4.2) - 2023-11-25

**Fixes**

- Re-publish package with [provenance](https://docs.npmjs.com/generating-provenance-statements)

## [7.4.1](https://github.com/metonym/svelte-highlight/releases/tag/v7.4.1) - 2023-10-13

**Fixes**

- Re-publish package after correctly building it

## [7.4.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.4.0) - 2023-10-13

**Features**

- upgrade `highlight.js` to version [11.9.0](https://github.com/highlightjs/highlight.js/releases/tag/11.9.0)

## [7.3.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.3.0) - 2023-05-13

**Features**

- upgrade `highlight.js` to version [11.8.0](https://github.com/highlightjs/highlight.js/releases/tag/11.8.0)

## [7.2.1](https://github.com/metonym/svelte-highlight/releases/tag/v7.2.1) - 2023-04-01

**Fixes**

- line numbers should not be covered by a solid fill, custom line background color
- line numbers column should not be covered by code if scrollable

## [7.2.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.2.0) - 2023-02-14

**Features**

- support highlighted lines in `LineNumbers` through the `highlightedLines` prop

## [7.1.2](https://github.com/metonym/svelte-highlight/releases/tag/v7.1.2) - 2023-01-01

**Fixes**

- correctly set top/bottom padding in `LineNumbers` if `code` is updated

## [7.1.1](https://github.com/metonym/svelte-highlight/releases/tag/v7.1.1) - 2022-12-31

**Fixes**

- republish package

## [7.1.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.1.0) - 2022-12-31

**Features**

- add `startingLineNumber` prop to `LineNumbers`

## [7.0.1](https://github.com/metonym/svelte-highlight/releases/tag/v7.0.1) - 2022-12-30

**Fixes**

- reset `table` styles in `LineNumbers`

## [7.0.0](https://github.com/metonym/svelte-highlight/releases/tag/v7.0.0) - 2022-12-30

**Breaking Changes**

- rename langtag style props
  - `--hljs-background` -> `--langtag-background`
  - `--hljs-foreground` -> `--langtag-color`
  - `--hljs-radius` -> `--langtag-border-radius`
- mark `code`, `language` as required props

**Features**

- include inferred `language` in `on:highlight` event detail in `HighlightAuto`
- add `LineNumbers` component to support rendering line numbers
- upgrade `highlight.js` to version [11.7.0](https://github.com/highlightjs/highlight.js/releases/tag/11.7.0)

**Fixes**

- use `HTMLAttributes` from `svelte/elements` to correctly type `$$restProps`

## [6.2.1](https://github.com/metonym/svelte-highlight/releases/tag/v6.2.1) - 2022-08-07

**Fixes**

- generate types for `svelte-highlight/languages/*`, `svelte-highlight/styles/*`

**Documentation**

- add dynamic import example
- document CDN styles usage
- use TypeScript in all example set-ups
- remove Snowpack example as it is no longer maintained
- update set-up instructions for SvelteKit/Vite

## [6.2.0](https://github.com/metonym/svelte-highlight/releases/tag/v6.2.0) - 2022-07-13

**Features**

- upgrade `highlight.js` to version [11.6.0](https://github.com/highlightjs/highlight.js/releases/tag/11.6.0) (net +2 styles)

## [6.1.1](https://github.com/metonym/svelte-highlight/releases/tag/v6.1.1) - 2022-07-02

**Fixes**

- remove `language` prop type from `HighlightAuto` TypeScript definitions

## [6.1.1](https://github.com/metonym/svelte-highlight/releases/tag/v6.1.1) - 2022-06-27

**Refactor**

- remove unnecessary `language` null check when setting `data-language` attribute
- reduce `.langtag` CSS specificity

## [6.1.0](https://github.com/metonym/svelte-highlight/releases/tag/v6.1.0) - 2022-06-10

**Features**

- port Svelte components to TypeScript

**Documentation**

- fix prop table types and default values

## [6.0.1](https://github.com/metonym/svelte-highlight/releases/tag/v6.0.1) - 2022-03-26

**Fixes**

- update generated `SUPPORTED_LANGUAGES.md` and `SUPPORTED_STYLES.md`

## [6.0.0](https://github.com/metonym/svelte-highlight/releases/tag/v6.0.0) - 2022-03-26

**Breaking Changes**

- use SvelteKit to package the library and auto-generate TypeScript definitions
  - styles are moved from `src/styles` to `styles`
  - languages are moved from `src/languages` to `languages`

## [5.3.2](https://github.com/metonym/svelte-highlight/releases/tag/v5.3.2) - 2022-03-16

- specify in docs that Vite should optimize both "highlight.js" and "highlight.js/lib/core" if using SvelteKit or Vite

## [5.3.1](https://github.com/metonym/svelte-highlight/releases/tag/v5.3.1) - 2022-03-16

- use default highlight.js library for `HighlightAuto`

## [5.3.0](https://github.com/metonym/svelte-highlight/releases/tag/v5.3.0) - 2022-03-12

- upgrade `highlight.js` to version 11.5.0 (net +1 language, +3 styles)

## [5.2.2](https://github.com/metonym/svelte-highlight/releases/tag/v5.2.2) - 2022-02-25

- use default export from `highlight.js/lib/core.js`

## [5.2.1](https://github.com/metonym/svelte-highlight/releases/tag/v5.2.1) - 2022-02-11

- remove whitespace from `pre`tags because Svelte v3.46.4 now preserves`pre` whitespace

## [5.2.0](https://github.com/metonym/svelte-highlight/releases/tag/v5.2.0) - 2022-01-06

- upgrade `highlight.js` to version 11.4.0 (net +1 style)

## [5.1.4](https://github.com/metonym/svelte-highlight/releases/tag/v5.1.4) - 2021-12-18

- recommend installing `highlight.js` as a dependency for pnpm users

## [5.1.3](https://github.com/metonym/svelte-highlight/releases/tag/v5.1.3) - 2021-11-13

- patch `highlight.js` to version 11.3.1

## [5.1.2](https://github.com/metonym/svelte-highlight/releases/tag/v5.1.2) - 2021-10-19

**Fixes**

- move TypeScript definitions components to the `src/` folder

## [5.1.1](https://github.com/metonym/svelte-highlight/releases/tag/v5.1.1) - 2021-10-19

**Fixes**

- emit TypeScript definitions for languages and styles to the `src/` folder

## [5.1.0](https://github.com/metonym/svelte-highlight/releases/tag/v5.1.0) - 2021-10-17

**Features**

- upgrade `highlight.js` to v11.3.0

## [5.0.0](https://github.com/metonym/svelte-highlight/releases/tag/v5.0.0) - 2021-10-08

**Breaking Changes**

- use `.svelte.d.ts` extension for TypeScript definitions

## [4.0.0](https://github.com/metonym/svelte-highlight/releases/tag/v4.0.0) - 2021-09-16

**Breaking Changes**

- move `.hljs` class from `pre` element to `code` to align with the intended usage of `highlight.js`
- change padding of `pre.langtag::after` to `1em` to prevent overpadding

## [3.4.0](https://github.com/metonym/svelte-highlight/releases/tag/v3.4.0) - 2021-09-12

**Features**

- add `data-language` attribute to `pre` element to allow targeted styling
- add `langtag` prop that displays the highlighted language if enabled

## [3.3.0](https://github.com/metonym/svelte-highlight/releases/tag/v3.3.0) - 2021-09-01

**Features**

- include named language export in `src/languages/*` files

## [3.2.1](https://github.com/metonym/svelte-highlight/releases/tag/v3.2.1) - 2021-09-01

**Documentation**

- update link to live demo

## [3.2.0](https://github.com/metonym/svelte-highlight/releases/tag/v3.2.0) - 2021-08-02

**Features**

- upgrade `highlight.js` to v11.2.0

## [3.1.0](https://github.com/metonym/svelte-highlight/releases/tag/v3.1.0) - 2021-07-08

**Features**

- upgrade `highlight.js` to v11.1.0

## [3.0.0](https://github.com/metonym/svelte-highlight/releases/tag/v3.0.0) - 2021-05-30

**Breaking Changes**

- `github-gist` style removed from `highlight.js`

**Features**

- upgrade `highlight.js` to v11.0.0
  - +2 styles (`github-dark`, `github-dark-dimmed`)

## [2.1.0](https://github.com/metonym/svelte-highlight/releases/tag/v2.1.0) - 2021-05-21

**Features**

- upgrade `highlight.js` to v11.0.0-beta1
  - +1 language (`wren`)
  - +1 style (`colors`)

## [2.0.0](https://github.com/metonym/svelte-highlight/releases/tag/v2.0.0) - 2021-04-30

**Breaking Changes**

- upgrade `highlight.js` to the next major version (v11), which supports ESM
  - removed languages: `c-like`, `htmlbars`, `sql_more`

**Features**

- added languages: `nestedtext`, `wasm`
- 143 new styles

## [2.0.0-rc.1](https://github.com/metonym/svelte-highlight/releases/tag/v2.0.0-rc.1) - 2021-04-30

**Fixes**

- omit `.js` extension when importing `highlight.js` language
- sort `types/styles/index.d.ts` by name

## [2.0.0-rc.0](https://github.com/metonym/svelte-highlight/releases/tag/v2.0.0-rc.0) - 2021-04-30

**Breaking Changes**

- upgrade `highlight.js` to the next major version (v11), which supports ESM
  - removed languages: `c-like`, `htmlbars`, `sql_more`

**Features**

- added languages: `nestedtext`, `wasm`
- 143 new styles

## [1.0.1](https://github.com/metonym/svelte-highlight/releases/tag/v1.0.1) - 2021-04-23

**Fixes**

- fix typos in `README.md`

## [1.0.0](https://github.com/metonym/svelte-highlight/releases/tag/v1.0.0) - 2021-04-23

**Breaking Changes**

- upgrade `highlight.js` to version 10.7
- remove all forwarded events from `Highlight`, `HighlightSvelte`
- remove legacy component; replace with `Highlight.svelte` as the default export
- remove Rollup from build process; only ship Svelte source code and languages/styles as ESM
- remove `highlightjs-svelte` dependency; use XML/JavaScript/CSS as sublanguages

**Features**

- add `HighlightAuto` component that auto highlights code
- major bundle size improvements by using only the `core` library

**Fixes**

- correctly type languages/styles

**Other**

- drop Node.js v12 from Travis CI build config

**Documentation**

- use SvelteKit instead of Sapper for the documentation/live demo site
- provide correct NPM install command

## [0.7.1](https://github.com/metonym/svelte-highlight/releases/tag/v0.7.1) - 2021-02-13

**Fixes**

- include `types` folder in published files

## [0.7.0](https://github.com/metonym/svelte-highlight/releases/tag/v0.7.0) - 2021-02-13

**Features**

- include highlighted markup in dispatched event detail
- add TypeScript definitions

**Fixes**

- mark CSS styles as side effects

## [0.6.2](https://github.com/metonym/svelte-highlight/releases/tag/v0.6.2) - 2020-05-10

- Fix "language is undefined" error by falling back to unhighlighted code

## [0.6.1](https://github.com/metonym/svelte-highlight/releases/tag/v0.6.1) - 2020-05-10

- Refactor build process to reduce bundled package size

## [0.6.0](https://github.com/metonym/svelte-highlight/releases/tag/v0.6.0) - 2020-05-03

- Export new `Highlight`, `HighlightSvelte` components; maintain backwards compatibility with `Legacy` component

- Require svelte^3.20.x as a peer dependency due to usage of the `$$restProps` API

- Support Svelte syntax highlighting by wrapping `highlightjs-svelte`

- Dispatch `highlight` event

- Forward the following events to the `pre` element (on:click, on:mouseover, on:mouseenter, on:mouseleave, on:focus, on:blur)

## [0.5.0](https://github.com/metonym/svelte-highlight/releases/tag/v0.5.0) - 2020-03-27

- Add editable support by exporting `contenteditable`, `spellcheck` props
  ([#105](https://github.com/metonym/svelte-highlight/issues/105))

## [0.4.1](https://github.com/metonym/svelte-highlight/releases/tag/v0.4.1) - 2020-02-01

- Bump `highlight.js` version from `9.17.1` to `9.18.1`

## [0.4.0](https://github.com/metonym/svelte-highlight/releases/tag/v0.4.0) - 2019-12-18

- Pass `id`, `style`, `class` props to `pre` element
  ([#48](https://github.com/metonym/svelte-highlight/issues/48))

- Deprecate `darkula` style
  ([#49](https://github.com/metonym/svelte-highlight/issues/49))

## [0.3.5](https://github.com/metonym/svelte-highlight/releases/tag/v0.3.5) - 2019-12-14

- Use `gh-pages` to publish demo

- Move documentation for supported languages, styles to `docs` folder

## [0.3.4](https://github.com/metonym/svelte-highlight/releases/tag/v0.3.4) - 2019-12-14

- Bump highlight.js from 9.17.0 to 9.17.1

## [0.3.3](https://github.com/metonym/svelte-highlight/releases/tag/v0.3.3) - 2019-12-12

- Use consistent terminology when documenting usage

- Add version number to demo

## [0.3.2](https://github.com/metonym/svelte-highlight/releases/tag/v0.3.2) - 2019-12-12

- Upgrade highlight.js to v9.17.0

## [0.3.1](https://github.com/metonym/svelte-highlight/releases/tag/v0.3.1) - 2019-12-11

- Move `src/docs` folder to `demo`
  ([#36](https://github.com/metonym/svelte-highlight/issues/36))

- Document custom language highlighting in README
  ([#35](https://github.com/metonym/svelte-highlight/issues/35))

## [0.3.0](https://github.com/metonym/svelte-highlight/releases/tag/v0.3.0) - 2019-11-18

- Add `code` prop for dynamically updating code

## [0.2.2](https://github.com/metonym/svelte-highlight/releases/tag/v0.2.2) - 2019-11-17

- Add new live demo and remove storybook

## [0.2.1](https://github.com/metonym/svelte-highlight/releases/tag/v0.2.1) - 2019-11-15

- Document supported languages, styles

## [0.2.0](https://github.com/metonym/svelte-highlight/releases/tag/v0.2.0) - 2019-11-10

- Export highlight.js theme CSS files as JavaScript

## [0.1.1](https://github.com/metonym/svelte-highlight/releases/tag/v0.1.1) - 2019-11-09

- Fix broken `svelte` import by publishing `src` folder

## [0.1.0](https://github.com/metonym/svelte-highlight/releases/tag/v0.1.0) - 2019-11-09

- Initial release
