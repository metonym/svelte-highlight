# Contributing

## Setup

The repo needs the [Bun](https://bun.sh) version in `.bun-version`.

```sh
bun install
bun run build:lib   # generates the grammars, styles and themes, which git doesn't hold
bun dev             # the docs site, at http://localhost:4321 (set PORT to change it)
```

Before you push, run the tests for what you changed, then `bun fix:changed` and `bun run test:types`.

## Adding a custom language

svelte-highlight ships two distinct ways to get a grammar highlighted, and it's easy to confuse them:

- **Consumer-facing:** [`fromHighlightJs`](README.md#custom-language) in `svelte-highlight/compat` — a runtime converter an *app* calls to highlight a language this package doesn't ship. Not what this document is about.
- **Contributor-facing (this document):** a grammar baked into the package itself, shipped as `svelte-highlight/languages/<name>` and demoed on the docs site. This is the pipeline below.

A bundled custom grammar touches 9 files across `scripts/`, `tests/`, and `www/`. `bun scripts/add-language.ts <name> "<Display Name>"` scaffolds all of them — see [Using the scaffold script](#using-the-scaffold-script) below — but you still need to author the grammar itself, its differential-corpus sample, its test assertions, and its preview snippets by hand.

### The pipeline

1. Write `scripts/custom-languages/<name>.js`: a plain hljs-mode module —

   ```js
   /** @type {import("highlight.js").LanguageFn} */
   function register(hljs) {
     return { name: "<name>", /* keywords, contains, aliases, case_insensitive */ };
   }

   export const <name> = { name: "<name>", register };
   export default <name>;
   ```

   Look at an existing grammar for the shape you need: `csv.js` for a keyword-less, `contains`-only grammar; `renpy.js` or `zig.js` for a keyword-heavy one. **Not automated — author this by hand.**

   Don't use regex lookbehind (`(?<=` or `(?<!`). It throws on Safari before 16.4, and `tests/no-lookbehind.test.ts` fails the build on it. Consume the preceding text in the `begin` match instead, or split the rule into a parent mode and a child mode. This applies to hljs patches too.
2. Append `"<name>",` to `CUSTOM_LANGUAGE_NAMES` in `scripts/build-languages.ts` (before the closing `] as const;`). *Automated by the scaffold.*
3. Add a `<name>: \`...\`` entry to `CUSTOM_SNIPPETS` in `tests/differential-corpus.ts` — a short, multi-construct sample (keywords/punctuation, at least one nested or structural construct). This feeds `tests/differential.test.ts`, which highlights it with both real `highlight.js` (via the grammar's own `register(hljs)`) and this repo's converted engine and asserts byte-identical output. **Not automated — the scaffold writes a `// TODO` placeholder; replace it with a real sample.**
   Then add a `<name>` row to `SYNTAX_FORMS` in `tests/syntax-forms.ts`: every form of comment, string and number in the language's reference, and its keywords. Work from the reference, not from the grammar. `tests/syntax-forms.test.ts` checks that each form is one span, and that every custom grammar has a row. **The scaffold adds an empty row, which fails until you fill it in.**
4. Bump `tests/languages.test.ts`'s `expect(languageNames.length).toEqual(<N>)` by however many languages you added. *Automated by the scaffold.*
5. Run `bun run build:lib` — regenerates `src/languages/<name>.js`, `SUPPORTED_LANGUAGES.md`, the alias table, and `www/data/languages.json`. Never hand-edit them. All but `SUPPORTED_LANGUAGES.md` are gitignored; that one is tracked, so commit its regenerated rows with the grammar.
   `tests/grammar-lint.test.ts` then checks the grammar with no input from you: every keyword can match, every scope is one that themes style, and a sample leaves no mode open.
6. Add `tests/<name>-language.test.ts`: `createRegistry()` from `../src/engine.js`, `registry.register(<name>.register)`, then 4-6 `test(...)` assertions on `registry.highlight(code, { language: "<name>" }).value` containing expected `<span class="hljs-...">` fragments (follow `tests/renpy-language.test.ts`'s shape). **Not automated — the scaffold writes a placeholder test; write real assertions.**
7. Update the two auto-generated snapshots by running the tests with `-u`: `bun test tests/languages.test.ts tests/languages-golden.test.ts --update-snapshots` (the golden test iterates every registered language automatically — a keyword-bearing grammar just needs to produce at least one `hljs-` span on a sample built from its own keyword table; no per-language entry required unless the grammar's keyword-bearing modes are gated behind a structural anchor, in which case add a prefix to `SAMPLE_PREFIXES` in `tests/languages-golden.test.ts`).
   Then run `bun scripts/build-conformance.ts` to add the new snippet to `spec/corpus.json`, the conformance corpus for other hosts, and commit it with the grammar.
8. Add `www/preview/<name>-preview-snippets.ts` (type `<Name>PreviewSnippet[]`, ≥3 entries, each `{ title, description?, code }` — follow `www/preview/csv-preview-snippets.ts`'s shape). *Scaffolded as an empty array with a `// TODO`; you still need to author real snippets.*
9. Add `<name>: "<Display Name> language preview",` to `LANGUAGE_PREVIEWS` in `www/routes.ts` (alphabetical; quote a name with a hyphen). This adds the `/preview-<name>` page. *Automated by the scaffold.*
10. Add `<name>: () => import("./<name>-preview-snippets"),` to `SNIPPET_LOADERS` in `www/preview/snippet-loaders.ts` (alphabetical). The preview page loads only this grammar and these snippets. *Automated by the scaffold.*

The scaffold script finishes steps 2, 4, 9 and 10, and writes `// TODO` placeholders for you to fill in for steps 1, 3, 6 and 8. Steps 5 and 7 are commands you run yourself.

Split the work into two commits, matching how every language pair in this repo's history has landed: a `feat(languages): …` commit covering steps 1-7 (grammar, registration, differential snippet, count bump, build output, language test, updated snapshots), and a `docs(languages): …` commit covering steps 8-10 (preview snippets, preview route, `snippet-loaders.ts` entry).

### Auditing an existing custom grammar

Custom grammars drift as their languages evolve (Zig removed `async`, Gleam added `echo` and `assert`, Solidity added `transient`). An audit pass is a small, per-language loop, not a rewrite:

1. **Probe before reading.** Write a throwaway `.context/*.ts` that registers the grammar's own `register(hljs)` on a fresh `highlight.js/lib/core` instance and highlights a sample built from the language's *current* release notes (new keywords, literal forms, declaration shapes, block constructs). Judge the output first; only then open `scripts/custom-languages/<name>.js`. Reading the grammar first biases you towards what it already handles.
2. **Rank what you find.** Outright bugs (a rule that swallows the wrong tokens, an entry that can never match) come first, then stable syntax the grammar predates, then holes in existing rules (a keyword table that stops at a block boundary, an operator rule missing one of its siblings). Skip proposals, nightly-only features, and anything so common as an identifier that styling it would misfire more than it helps (Kotlin's `value`, Ruby's `it`).
3. **Change the grammar in the smallest way that fits its existing shape.** A new keyword goes in the existing keyword string. A new operator goes in the existing operator alternation. A new block construct (an embedded language like Yul inside `assembly { }`) gets its own keyword table and a mode whose `begin` consumes the opening brace and whose nested braces are balanced by a `self`-recursive block mode, so it closes at its own `}` instead of the next one in the file.
4. **Extend the existing test file**, don't start a new one: append `test(...)` blocks to `tests/<name>-language.test.ts` for each new span, plus at least one negative case for the neighbouring syntax that must not change (an opcode name used as a plain Solidity identifier, a `<` comparison next to a new `<-` operator).
5. **Add new literal forms and keywords to the grammar's row** in `tests/syntax-forms.ts`, and **feed the differential corpus** if the change adds a structural construct (a new block or sublanguage): extend the grammar's `CUSTOM_SNIPPETS` entry in `tests/differential-corpus.ts` so `tests/differential.test.ts` proves the converted engine reproduces it byte-for-byte. Keyword-only additions don't need this.
6. **Validate with the targeted commands only:**

   ```sh
   bun run build:lib
   bun test tests/<name>-language.test.ts tests/syntax-forms.test.ts tests/grammar-lint.test.ts tests/differential.test.ts tests/languages-golden.test.ts tests/languages.test.ts
   bun run test:types
   bun fix:changed
   ```

   Re-run `languages-golden` with `--update-snapshots` only when its failure is the patched grammar's own sample gaining a span; anything else is a regression.
7. **Commit per language** as `fix(languages): <what it now recognizes>`, matching this repo's history for custom-grammar fixes, with a body naming the language version that introduced the syntax.

### Patching an hljs-derived grammar

Most shipped grammars come straight from `highlight.js` and are converted to the engine's IR at build time. When one of them has a bug or lags the language it targets (a new Go builtin, a new Python statement form), don't fork it into a custom grammar: add a **patch** that wraps the stock grammar and adjusts it.

1. Write `scripts/hljs-patches/<name>.js`:

   ```js
   import base from "highlight.js/lib/languages/<name>";

   /**
    * One bullet per fix, so the divergence from upstream is documented.
    * @type {import("highlight.js").LanguageFn}
    */
   function register(hljs) {
     const lang = base(hljs);
     // mutate `lang` (keywords, contains, ...) and return it
     return lang;
   }

   export const <name> = { name: "<name>", register };
   export default <name>;
   ```

   Two rules of thumb: (a) the stock grammar's keyword arrays are often module-level constants shared by every call, so *replace* them on `lang.keywords` rather than pushing into them; (b) locate the mode you're changing with a `find` on a stable property and `throw` if it's missing, so an upstream `highlight.js` bump that reshapes the grammar fails the build instead of silently dropping the patch.
2. Add `"<name>",` to `HLJS_PATCH_NAMES` in `scripts/build-languages.ts`, in alphabetical order. The name must be an hljs built-in that isn't also a custom grammar (the build asserts this). The grammar keeps its hljs identity in `SUPPORTED_LANGUAGES.md` (with a note pointing at the patch) and its license banner.
3. Run `bun run build:lib`. `tests/differential.test.ts` uses the patched grammar under real `highlight.js` as the baseline for that language, so the engine's output must stay byte-identical to hljs running your patch.
4. Add `tests/<name>-grammar-patch.test.ts`: highlight through `matchesHljs` (`tests/_hljs-parity.ts`), which asserts that the converted `src/languages/<name>.js` agrees with real hljs running the patch, then assert the specific `<span class="hljs-...">` fragments the patch introduces (follow `tests/go-grammar-patch.test.ts`). Include at least one "unchanged" case for neighbouring syntax the patch must not disturb. A patch that only adds an alias gets a row in `tests/alias-grammar-patches.test.ts` instead.
5. Run `bun test tests/languages.test.ts tests/languages-golden.test.ts --update-snapshots` if the golden sample for that grammar changed.

To find what a stock grammar misses, use the probe-first loop from [Auditing an existing custom grammar](#auditing-an-existing-custom-grammar): register the stock grammar on a fresh `highlight.js/lib/core` instance and highlight a sample from the language's latest release notes.

#### Adding an alias to an hljs built-in

`resolveLanguageName` and `highlightFence` read aliases from each grammar's own `aliases` field. To make a new name resolve to a stock grammar (for example, Shiki's `shellscript` for `bash`), write a patch that only extends that field:

```js
lang.aliases = [...(lang.aliases ?? []), "shellscript"];
```

Add a row with the grammar, its new aliases and a sample to `tests/alias-grammar-patches.test.ts`, which asserts that `resolveLanguageName` maps each alias to the grammar, and that the patched output equals the stock output. If two grammars claim the same alias, the build keeps the first and logs the one it ignored. A grammar's own name always wins over another grammar's alias.

Note that custom grammars which embed an hljs built-in (`astro`, `svelte`, `vue`, `tsrx`, ... import `highlight.js/lib/languages/typescript` directly) still embed the *stock* grammar when run under real `highlight.js`; at runtime in this package the embed resolves by name to the patched grammar. The converter registers patched grammars last for the same reason: those customs re-register the stock built-in as a side effect.

### Using the scaffold script

```sh
bun scripts/add-language.ts <name> "<Display Name>"
```

`<name>` must be lowercase `[a-z][a-z0-9-]*` and must not already exist. The script writes the 3 new files (grammar stub, language test stub, preview-snippets stub) and edits the 6 existing ones (`build-languages.ts`, `differential-corpus.ts`, `syntax-forms.ts`, `languages.test.ts`, `routes.ts`, `snippet-loaders.ts`) described above, then prints a summary and the exact follow-up commands to run once you've filled in the grammar.

### Choosing a language to add

Pick a language that scores on at least two of these signals:

- **GitHub pushers:** the [GitHub Innovation Graph](https://github.com/github/innovationgraph) counts people who push code in each language per quarter. Compare the latest quarter with the same quarter a year earlier to see the trend.
- **Editor installs:** installs of the language's main VS Code extension.
- **Other highlighters:** support in [Shiki](https://shiki.style/languages) or [Linguist](https://github.com/github-linguist/linguist/blob/main/lib/linguist/languages.yml).

Skip formats that people commit but rarely paste into docs or READMEs (Procfile, Jupyter notebooks, autoconf M4). Their pusher counts are high, but few people need them highlighted. If a stock grammar already covers the language under another name, add an alias instead (see [Adding an alias to an hljs built-in](#adding-an-alias-to-an-hljs-built-in)).

### Quality bar

Before opening a PR for a new language, check:

- **Aliases.** Does the language have real hljs-style file-extension or name aliases (like CSV's `tsv`)? Add them to the grammar's `aliases` field if so.
- **`disableAutodetect`.** Make an explicit decision, don't leave the default unexamined. Default is `false`. Set it to `true` when the grammar's syntax is generic enough to plausibly false-positive during auto-detection — e.g. a bare URL or a semver range has almost no syntax that couldn't also appear as a fragment of an unrelated language, or embedded inside a wholly different document. Most grammars with real keywords or a distinctive structural anchor don't need this. Also set it to `true` when the format extends a grammar that already ships, so one sample is valid in both: a grammar for `.http` request files would share most samples with the shipped `http` grammar, and the two would split detection.
- **Relevance sanity check.** Only matters when `disableAutodetect` is `false`. Run `registry.highlight()` on the new grammar's differential-corpus sample under 3-5 syntactically similar existing language names and confirm none of them produce a plausible-looking result — i.e. the new grammar isn't going to get misdetected as, or steal detection from, a neighbor.
- **Snapshot corpus.** The ≥3 preview snippets must be real-world examples (an actual API endpoint, an actual config block, an actual template), not synthetic keyword soup that happens to hit every branch of the grammar.

### Commands

```sh
bun run build:lib
bun test tests/languages.test.ts tests/languages-golden.test.ts tests/<name>-language.test.ts --update-snapshots
bun run test:types
bun fix:changed
```

For a full run, use `bun run test:unit`. A bare `bun test` also picks up the statius files under `tests/e2e/`, which fail outside `bun run test:e2e`.

## Component API

Components use Svelte 5 runes, but the app that renders them can be in legacy mode.

- **Events** are callback props that get the payload itself: `onhighlight({ highlighted })`, not a `CustomEvent`.
- **Handlers.** `{...rest}` on an element replaces the component's own handler, or is replaced by it. If the element sets `onclick`, take `onclick` out of `$props()` and call it after the component's own work, as `CopyButton` does.
- **Bindable props** take no fallback: `$bindable()`, not `$bindable("")`. Svelte throws when an app binds a variable that starts `undefined`. Put the default in a `$derived`, as `WrapToggle` does.

`tests/components-runes.test.ts` checks the last two, and that every component compiles in runes mode without a warning. `bun lint` checks that every optional member in a `.svelte.d.ts` file accepts `undefined`.

**Svelte version.** The lowest version in `peerDependencies` is one where the components compile and also render on the server. The two differ: 5.20 compiles `Highlight`, then throws when it renders it. `tests/components-ssr.test.ts` renders every component with that version, installed as `svelte-min`, so change both together.

### Breaking changes

Svelte reports almost nothing when an app still uses a removed API. A leftover `on:` listener never runs, a leftover `slot="..."` doesn't render, and a removed prop becomes an attribute on the element. So a pull request that breaks an API also:

- adds the old and new usage to [MIGRATION.md](MIGRATION.md), and says what happens to code that isn't changed;
- adds the old name to the search commands there;
- updates the samples and API tables in the README.

Check what the guide says by running it: put the old usage in a component, then run `svelte-check` and the search commands on it.

## Component styles

Components ship as `.svelte` source, and the app compiles them in whatever mode it uses: CSS injected or external, SSR, or prebundled by vite-plugin-svelte in dev. A `<style>` block has to work in all of them, so it can't rely on the bundler resolving a file.

Svelte keeps `@import` and `url()` as written. With injected CSS, the browser resolves a relative path against the page URL and gets a 404 ([#663](https://github.com/metonym/svelte-highlight/issues/663)). Write the rules inline in each component that needs them, even if that duplicates a few lines. For styles a user opts into, ship a CSS file in the `exports` map (like `search.css`) and have the user import it.

`tests/component-css-imports.test.ts` compiles every component and fails if its CSS has an `@import` or a relative `url()`.

### Reduced motion

A caret keeps blinking under `prefers-reduced-motion: reduce`. The blink is a cue, not decoration: it shows where output lands and that more is coming. This covers `HighlightStream`, `stream.css`, `Typewriter` and `DiffView`, so don't add an `animation: none` rule for a caret. `Typewriter`'s reveal also ignores the setting, and the README tells users how to check it themselves.

Turn off everything else that moves, such as spinners and transitions.

## Benchmarks

Suites live in `bench/*.bench.ts` and run on [ostia](https://github.com/metonym/ostia).

```sh
bun run bench                                  # every suite
bunx ostia bench bench/tokenize.bench.ts       # one suite
bun bench:ab bench/tokenize.bench.ts           # working tree vs HEAD
bun bench:ab --base origin/master bench/*.bench.ts
```

`bun bench:ab` is `ostia ab --base-setup "bun scripts/index.ts"`. It runs base and candidate in one process, alternating, and times each suite in both orders, so machine noise mostly cancels. The setup command builds the base commit's generated grammars, styles, and themes, which git doesn't hold. A change counts as a win only when ostia confirms it in fresh processes. Add `--alloc` or `--peak-mem` to compare memory too.

Pull requests that touch `src/`, `bench/`, `scripts/`, `package.json`, or `bun.lock` also run a non-blocking `bench:ab` job (`.github/workflows/perf.yml`) on a subset of suites. It posts the table to the job summary and to one PR comment, updated on each push.

## Releasing

For maintainers.

1. On `master`, commit `vX.Y.Z` with only the `CHANGELOG.md` entry and the `version` in `package.json`.
2. Tag it with `git tag -m vX.Y.Z vX.Y.Z`. Push `master`, then the tag. `.github/workflows/release.yml` publishes to npm.
3. Create the GitHub release as a draft, and publish it once npm has the version. If the job fails before it publishes, start it again with `gh run rerun <run id> --failed`.
4. After a major version, upgrade `svelte-highlight` in `examples/*`. A `^` range doesn't cross majors, so `bun upgrade-examples` leaves them behind.

The notes for a major version start with how to migrate: the Svelte version it needs, before and after samples, and a link to `MIGRATION.md` at the tag.

### Backporting a fix to version 7

Version 7 is for apps on Svelte 3 and 4, and lives on the `7.x` branch. It gets bug fixes only. Fix `master` first.

1. On `7.x`, run `git cherry-pick <sha>` with the commit from `master`. Fixes in plain `.js` files usually apply as they are. The components are in legacy mode there, so write a fix to a `.svelte` file by hand.
2. Run `bun test tests/svelte-4-compile.test.ts`, which compiles every component with Svelte 4. The rest of the suite uses Svelte 5 and doesn't catch syntax that Svelte 4 rejects: 7.24.0 to 7.28.2 failed to build there.
3. Push `7.x` and start CI with `gh workflow run ci.yml --ref 7.x`. A push to this branch doesn't start it.
4. Once CI passes, release as above, but from `7.x`. Create the GitHub release with `--latest=false`, so version 8 keeps the "Latest" label.
5. Check that `npm view svelte-highlight dist-tags` still has version 8 as `latest`. `release.yml` on `7.x` publishes with `--tag latest-7`; a plain `npm publish` would move `latest` back to version 7.
6. Copy the changelog entry to `master`, above the previous 7.x entry.

For the next major version, cut the `8.x` branch from the last 8.x tag, and add `--tag latest-8` to `npm publish` in its `release.yml` before you release from it.
