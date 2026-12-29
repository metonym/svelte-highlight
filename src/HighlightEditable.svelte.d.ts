import type { Component } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type { EditorHistorySnapshot } from "./editable.d.ts";
import type { LanguageType } from "./languages";
import type { ThemePalette } from "./theme.d.ts";

export type HighlightEditableProps = Omit<
  HTMLAttributes<HTMLPreElement>,
  "children" | "onblur" | "onchange"
> & {
  /** Editable code (`bind:code`). */
  code?: string | undefined;

  /**
   * Language module from `svelte-highlight/languages/*`.
   * @example
   * import typescript from "svelte-highlight/languages/typescript";
   */
  language: LanguageType<string>;

  /**
   * Number of spaces inserted by the Tab key.
   * @default 2
   */
  tabSize?: number | undefined;

  /**
   * Maximum number of undo snapshots retained.
   * @default 200
   */
  historyLimit?: number | undefined;

  /**
   * Blocks edits while keeping highlighting, caret, and selection active.
   * @default false
   */
  readonly?: boolean | undefined;

  /**
   * Rendering engine. `"css-highlights"` (experimental) paints tokens via
   * the CSS Custom Highlight API instead of `<span>`s (Chrome 105+, Safari
   * 17.2+, Firefox 140+), falling back to `"dom"` elsewhere (see
   * `resolvedEngine()`). Colors only: `::highlight()` ignores
   * `font-weight` and `font-style`, so bold and italic are dropped.
   * @default "dom"
   */
  engine?: "dom" | "css-highlights" | undefined;

  /**
   * Theme CSS (`svelte-highlight/styles/<theme>`) or `ThemePalette`
   * (`svelte-highlight/themes/<theme>`) for `"css-highlights"` mode. Each
   * token gets the `color` and `background-color` that the theme gives
   * its `<span>` in the `"dom"` engine, compound scopes included.
   * @example
   * import a11yDark from "svelte-highlight/styles/a11y-dark";
   * @example
   * import atomOneDark from "svelte-highlight/themes/atom-one-dark";
   */
  theme?: string | ThemePalette | undefined;

  /**
   * Accessible name of the editor (`aria-label`). The editor has
   * `role="textbox"`, so name it for what it edits.
   * @default "Code editor"
   */
  label?: string | undefined;

  /** Called on each edit with the current code. */
  onchange?: ((detail: { code: string }) => void) | undefined;

  /** Called on blur with the current code. */
  onblur?: ((detail: { code: string }) => void) | undefined;

  /** Called when the undo history changes. */
  onhistory?: ((snapshot: EditorHistorySnapshot) => void) | undefined;

  /**
   * Color of the focus outline.
   * @default "#4589ff"
   */
  "--outline-color"?: string | undefined;

  /**
   * Width of the focus outline.
   * @default "2px"
   */
  "--outline-width"?: string | number | undefined;

  /**
   * Offset of the focus outline.
   * @default "-2px"
   */
  "--outline-offset"?: string | number | undefined;
};

declare const HighlightEditable: Component<
  HighlightEditableProps,
  {
    /** Undo to the previous history snapshot. */
    undo(): void;

    /** Redo the last undone history snapshot. */
    redo(): void;

    /** Focus the editor. */
    focus(): void;

    /** Select the entire document. */
    selectAll(): void;

    /** Insert text at the caret (replacing any selection). */
    insert(text: string): void;

    /** Indent the selected lines (or insert one indent at the caret). */
    indent(): void;

    /** Dedent the selected lines. */
    outdent(): void;

    /** Replace the entire document, recording it as an undo step. */
    setCode(value: string): void;

    /** Empty the document. */
    clear(): void;

    /** Whether an undo step is available. */
    canUndo(): boolean;

    /** Whether a redo step is available. */
    canRedo(): boolean;

    /**
     * The engine on screen. `"css-highlights"` once it paints. `"dom"`
     * before mount, where `CSS.highlights` is missing, while the color
     * resolver loads, and while that load has failed.
     */
    resolvedEngine(): "dom" | "css-highlights";
  },
  "code"
>;
type HighlightEditable = ReturnType<typeof HighlightEditable>;
export default HighlightEditable;
