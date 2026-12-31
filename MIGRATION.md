# Migrating from version 7 to version 8

Version 8 is written in Svelte 5 runes. It needs Svelte 5.56 or later. Your own components can stay in legacy mode. Callback props and snippets work there too.

## Steps

1. On Svelte 3 or 4, move your app to Svelte 5 first, with [Svelte's migration guide](https://svelte.dev/docs/svelte/v5-migration-guide). Version 7 of this package runs on Svelte 5, so you can do this before you upgrade it.
2. Install version 8:

   ```sh
   npm install svelte-highlight@8
   ```

3. Find what to change. In components with `<script lang="ts">`, [`svelte-check`](https://svelte.dev/docs/cli/sv-check) reports every removed prop, event, slot, method, type and import:

   ```sh
   npx svelte-check
   ```

   It can't tell you that `HighlightAuto` changed, because the name still exists. See [Renamed](#renamed).

   In plain JavaScript components nothing is reported, and most leftovers fail silently. Search for them:

   ```sh
   # Events, and props that only this package has
   grep -rnE --include='*.svelte' 'on:(highlight|done|windowchange|tokenize|change|blur|history|stats|navigate|review|fence|copy|error|progress)|HighlightSvelte|HighlightAuto|wrapLines|hideBorder|highlightedLines|bind:(scopeClass|revealed|total)' src

   # Slots, and methods called on a component
   grep -rnE --include='*.svelte' 'slot="(start|titlebar|text|fence|fold|note|actions|header)"|let:|getCode\(|(next|prev)Change\(|(expand|collapse)All\(|decideAll\(|get(Result|Patch)\(' src
   ```

   Also check `text` on `CopyButton` and `WrapToggle`, `on:click` on `ToolbarButton`, and `on:mouseenter` and `on:mouseleave` on `CopyButton`.

4. Make the changes below. `npx sv migrate svelte-5` converts most slots for you, but not `on:` listeners on components.

| Left over from version 7 | What happens in version 8 |
| :-- | :-- |
| `on:highlight` or another `on:` listener | It never runs. No error. |
| `slot="titlebar"` or another named slot | The content doesn't render. No error. |
| `let:highlighted` | Throws an error. |
| A removed or renamed prop | It becomes an attribute on the element. No error. |
| A removed method | Throws a `TypeError` when called. |
| A removed component | The import fails. |

## What to change

### Events are callback props

Rename `on:event` to `onevent`, and read the payload from the argument itself. There is no `detail`.

```diff
-<Highlight {language} {code} on:highlight={(e) => save(e.detail.highlighted)} />
+<Highlight {language} {code} onhighlight={(e) => save(e.highlighted)} />
```

To pass an event on to a parent, take the callback as a prop. A bare `on:highlight` on one of these components no longer forwards it.

```diff
+<script>
+  let { onhighlight } = $props();
+</script>
+
-<Highlight {language} {code} on:highlight />
+<Highlight {language} {code} {onhighlight} />
```

| Component | Callback | Argument |
| :-- | :-- | :-- |
| `Highlight` | `onhighlight` | `{ highlighted, events }` |
| `HighlightAuto`, `HighlightAutoSync` | `onhighlight` | `{ highlighted, events, language, secondBest }` |
| `HighlightStream` | `onhighlight` | `{ highlighted }` |
| | `ondone` | none |
| | `onwindowchange` | `{ start, end, lineCount }` |
| `HighlightVirtual` | `onwindowchange` | `{ start, end, lineCount }` |
| | `ontokenize` | `{ through, lineCount }` |
| `HighlightEditable` | `onchange`, `onblur` | `{ code }` |
| | `onhistory` | `{ entries, index, canUndo, canRedo }` |
| `HighlightDiff` | `onstats` | `{ additions, deletions, changes }` |
| | `onnavigate` | `{ change, index, count }` |
| | `onreview` | `{ decisions, text }` |
| `MarkdownStream` | `onfence` | `{ id, lang }` |
| | `ondone` | none |
| `Typewriter` | `ondone` | none |
| | `onprogress` | `{ revealed, total }` |
| `CopyButton` | `oncopy` | `{ code }` |
| | `onerror` | `{ error }` |
| | `onmouseenter`, `onmouseleave`, any other DOM handler | the DOM event |
| `ToolbarButton`, `WrapToggle` | `onclick`, any other DOM handler | the DOM event |
| `FileTabs` | `onchange` | `{ active }` |

The `highlight` action and the `<shl-code>` element still dispatch DOM events, so they keep `detail`.

### Slots are snippets

```diff
-<Highlight {language} {code} let:highlighted>
-  <LineNumbers {highlighted} />
+<Highlight {language} {code}>
+  {#snippet children({ highlighted })}
+    <LineNumbers {highlighted} />
+  {/snippet}
 </Highlight>
```

A named slot becomes a snippet with the same name, whether it was on an element, a component or `<svelte:fragment>`:

```diff
 <CodeWindow>
-  <FileTabs {files} bind:active slot="titlebar" />
+  {#snippet titlebar()}
+    <FileTabs {files} bind:active />
+  {/snippet}
   <Highlight {language} {code} />
 </CodeWindow>
```

One name changed. `MarkdownStream`'s `text` slot is now `prose`, because `text` is already a prop. `sv migrate` leaves this one for you to do by hand:

```diff
 <MarkdownStream {text}>
-  <svelte:fragment slot="text" let:segment>{segment.text}</svelte:fragment>
+  {#snippet prose({ segment })}
+    {segment.text}
+  {/snippet}
 </MarkdownStream>
```

| Component | Snippet | Argument |
| :-- | :-- | :-- |
| `Highlight`, `HighlightAuto`, `HighlightAutoSync` | `children` | `{ highlighted, events, langtag, wrap, languageName }` |
| `HighlightStyle` | `children` | `{ scopeClass }` |
| `CopyButton` | `children` | `{ copied, copying }` |
| `WrapToggle` | `children` | `{ wrap }` |
| `FileTabs` | `children` | `{ active }` |
| `ToolbarButton` | `children` | none |
| `CodeToolbar` | `start`, `children` | none |
| `CodeWindow` | `titlebar`, `children` | none |
| `MarkdownStream` | `prose` | `{ segment }` |
| | `fence` | `{ segment, language }` |
| `DiffView` | `fold` | `{ fold, count, toggle }` |
| | `note` | `{ note }` |
| | `actions` | `{ change, decision, decide }` |
| `DiffFileList` | `header` | `{ file, index, stats, collapsed, toggle }` |

Plain content without `let:`, such as an icon in `ToolbarButton`, needs no change.

A snippet can't change `$state` while it renders. If a slot did, as in `{save(highlighted)}`, use `onhighlight` instead. Svelte reports it as `state_unsafe_mutation`.

### Renamed

| Version 7 | Version 8 |
| :-- | :-- |
| `HighlightAutoLazy` | `HighlightAuto` |
| `HighlightAuto` | `svelte-highlight/HighlightAutoSync.svelte` |
| `<LineNumbers wrapLines>` | `<LineNumbers wrap>` |
| `<CopyButton text>`, `<WrapToggle text>` | `<CopyButton label>`, `<WrapToggle label>` |

`HighlightAuto` is the one to check. It used to import all 279 grammars and render highlighted code on the server. Now it loads only the grammars it needs, and the server renders plain text. If you need highlighted server output, import `HighlightAutoSync.svelte`.

### Removed

| Version 7 | Use instead |
| :-- | :-- |
| `<HighlightSvelte {code} />` | `<Highlight language={svelte} {code} />`, with `svelte-highlight/languages/svelte` |
| `<LineNumbers hideBorder>` | `--border-color="transparent"` |
| `<LineNumbers highlightedLines={[0, 2]}>` | `lineStates={{ 0: "highlighted", 2: "highlighted" }}` |
| `<HighlightStyle bind:scopeClass>` | the `scopeClass` prop, or the `children` snippet |
| `<Typewriter bind:revealed bind:total>` | `onprogress={({ revealed, total }) => …}` |
| `editor.getCode()` on `HighlightEditable` | `bind:code` |
| `ref.nextChange()` and the other methods of `HighlightDiff` | the same methods on `ref.diff`, listed below |

`HighlightDiff` still exports its controller as `diff`:

| Version 7 | Version 8 |
| :-- | :-- |
| `ref.nextChange()`, `ref.prevChange()` | `ref.diff.nextChange()`, `ref.diff.prevChange()` |
| `ref.expandAll()`, `ref.collapseAll()` | `ref.diff.expandAll()`, `ref.diff.collapseAll()` |
| `ref.decideAll(decision)` | `ref.diff.decideAll(decision)` |
| `ref.getResult()` | `ref.diff.result()` |
| `ref.getPatch(paths)` | `ref.diff.patch(paths)` |

`bind:` still works on `HighlightEditable`'s `code`, `HighlightDiff`'s `view`, `FileTabs`' `active` and `WrapToggle`'s `wrap`.

### Types

The components are typed as `Component` instead of `SvelteComponentTyped`. The `*Props` types of the components that remain keep their names, and now include the callbacks and snippets. The `*Events` and `*Slots` types are gone:

| Version 7 | Version 8 |
| :-- | :-- |
| `HighlightEvents["highlight"]` | `HighlightDetail`, from `svelte-highlight/Highlight.svelte` |
| `HighlightSlots["default"]` | `HighlightChildrenProps`, from the same file |
| `HighlightAutoEvents["highlight"]`, `HighlightAutoLazyEvents["highlight"]` | `HighlightAutoDetail`, from `svelte-highlight/HighlightAuto.svelte` |
| `HighlightStreamEvents["windowchange"]` | `WindowChangeDetail`, from `svelte-highlight/HighlightStream.svelte` |
| `HighlightEditableEvents["history"]` | `EditorHistorySnapshot`, from `svelte-highlight/editable` |
| `DiffViewSlots["fold"]`, `DiffViewSlots["actions"]` | `DiffFoldProps`, `DiffActionsProps`, from `svelte-highlight/DiffView.svelte` |
| `DiffFileListSlots["header"]` | `DiffFileHeaderProps`, from `svelte-highlight/DiffFileList.svelte` |
| Any other event, such as `TypewriterEvents["progress"]` | `Parameters<NonNullable<TypewriterProps["onprogress"]>>[0]` |
| `ComponentProps<Highlight>` | `ComponentProps<typeof Highlight>` |

An event type was a `CustomEvent`. The new ones are the payload, without `detail`.

The type of an instance has the same name as the component, so this doesn't change:

```svelte
<script lang="ts">
  import { HighlightDiff } from "svelte-highlight";

  let ref: HighlightDiff;
</script>
```

## Changes in behavior

- `HighlightStream` calls `onhighlight` once when it mounts, not twice.
- `onhighlight`, `ondone` and `onfence` are called after the DOM updates. Version 7 called some of them while rendering.
- A `bind:` to a variable that starts `undefined` leaves it `undefined` until the value changes, except for `FileTabs`' `active`.

The engine, grammars, themes, `svelte-highlight/static`, and every entry point without a component are the same as in version 7.
