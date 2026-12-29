import type { SvelteComponentTyped } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type { LangtagProps } from "./Highlight.svelte";
import type { LanguageName } from "./languages";

export type LineNumbersProps = HTMLAttributes<HTMLDivElement> &
  LangtagProps & {
    /**
     * Highlighted HTML. Required unless `lines` is passed.
     * @example
     * <Highlight language={typescript} {code} langtag let:highlighted let:langtag let:languageName>
     *  <LineNumbers {highlighted} {langtag} {languageName} />
     * </Highlight>
     */
    highlighted?: string | undefined;

    /**
     * Pre-split per-line HTML (e.g. from `splitLines` or
     * `TokenizedDocument#lineRange`). Overrides `highlighted`; use it to
     * render a window of a larger document.
     */
    lines?: string[] | undefined;

    /**
     * Total document line count for gutter width when `lines` is a window.
     * @example
     * <LineNumbers lines={doc.lineRange(start, end)} startingLineNumber={start + 1} lineCount={doc.lineCount()} />
     */
    lineCount?: number | undefined;

    /** Language name. @default "plaintext" */
    languageName?: LanguageName | (string & {}) | undefined;

    /** Hide the line numbers column border. @default false */
    hideBorder?: boolean | undefined;

    /** Starting line number. @default 1 */
    startingLineNumber?: number | undefined;

    /** Wrap long lines. @default false */
    wrapLines?: boolean | undefined;

    /**
     * Line indices to highlight.
     * @default []
     * @example [0, 1, 9]
     */
    highlightedLines?: number[] | undefined;

    /**
     * Per-line state, indexed relative to `lines`/`highlighted`. Merged with
     * `highlightedLines`. `"focus"` is exempt from dimming but has no
     * background.
     * @default {}
     * @example { 1: "added", 2: "removed", 4: "focus" }
     */
    lineStates?:
      Record<number, "highlighted" | "focus" | "added" | "removed"> | undefined;

    /**
     * Accessible name of the scrollable region. The region is
     * keyboard-focusable so keyboard users can scroll it. Inside a
     * `CodeWindow`, the window's `title` or `label` is the default.
     * @default "Code with line numbers"
     */
    label?: string | undefined;

    /** Line number text color. @default currentColor */
    "--line-number-color"?: string | undefined;

    /**
     * Width of one gutter digit; the gutter scales with the digit count.
     * @default "0.6em"
     */
    "--line-number-digit-width"?: string | undefined;

    /** Border color. @default currentColor */
    "--border-color"?: string | undefined;

    /** Left cell padding. @default 1em */
    "--padding-left"?: number | string | undefined;

    /** Right cell padding. @default 1em */
    "--padding-right"?: number | string | undefined;

    /** Highlighted line background. @default "rgba(254, 241, 96, 0.2)" */
    "--highlighted-background"?: string | undefined;

    /**
     * Background of lines with a `lineStates` `"added"` state.
     * @default "rgba(46, 204, 113, 0.15)"
     */
    "--line-added-background"?: string | undefined;

    /**
     * Background of lines with a `lineStates` `"removed"` state.
     * @default "rgba(231, 76, 60, 0.15)"
     */
    "--line-removed-background"?: string | undefined;

    /**
     * Un-highlighted line opacity when any line has a state.
     * @default 1
     * @example 0.4
     */
    "--unhighlighted-opacity"?: number | string | undefined;

    /**
     * Un-highlighted line filter when any line has a state.
     * @default none
     * @example "blur(2px)"
     */
    "--unhighlighted-filter"?: string | undefined;
  };

export type LineNumbersEvents = {};

export type LineNumbersSlots = {};

export default class LineNumbers extends SvelteComponentTyped<
  LineNumbersProps,
  LineNumbersEvents,
  LineNumbersSlots
> {}
