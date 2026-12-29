import type { Component } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type { LanguageType } from "./languages";

export interface WindowChangeDetail {
  /** Index of the first rendered line (inclusive). */
  start: number;
  /** Index of the last rendered line (exclusive). */
  end: number;
  /** Total number of lines in the document so far. */
  lineCount: number;
}

export type HighlightStreamProps = Omit<
  HTMLAttributes<HTMLPreElement>,
  "children"
> & {
  /**
   * Growing code buffer; chunks may split mid-token or mid-line.
   * @default ""
   */
  code?: string | undefined;

  /**
   * Language module.
   * Import languages from `svelte-highlight/languages/*`.
   * @example
   * import typescript from "svelte-highlight/languages/typescript";
   */
  language: LanguageType<string>;

  /**
   * Stream finished: hides the caret and performs one final full highlight.
   * @default false
   */
  done?: boolean | undefined;

  /**
   * Show a blinking caret at the end of output while `!done`.
   * @default true
   */
  caret?: boolean | undefined;

  /**
   * Stick to the bottom while streaming, unless the user scrolls away.
   * @default false
   */
  autoScroll?: boolean | undefined;

  /**
   * Render only the lines in the viewport (plus `overscan`). Output stays the
   * streaming parse even once `done`, and `onhighlight` is not called.
   * @default false
   */
  virtualize?: boolean | undefined;

  /**
   * Extra lines rendered above and below the viewport when `virtualize` is set.
   * @default 12
   */
  overscan?: number | undefined;

  /**
   * Lines between engine checkpoints when `virtualize` is set.
   * @default 100
   */
  checkpointInterval?: number | undefined;

  /**
   * Announced by a polite live region once `done`. Set to `""` to disable.
   * @default "Code finished streaming"
   */
  doneText?: string | undefined;

  /**
   * Accessible name of the scrollable code region. The region is
   * keyboard-focusable so keyboard users can scroll it. Inside a
   * `CodeWindow`, the window's `title` or `label` is the default.
   * @default "Code"
   */
  label?: string | undefined;

  /** Called with the highlighted HTML after each render. */
  onhighlight?: ((detail: { highlighted: string }) => void) | undefined;

  /** Called after the final full highlight once `done` is set. */
  ondone?: (() => void) | undefined;

  /** Called when the rendered window changes; `virtualize` mode only. */
  onwindowchange?: ((detail: WindowChangeDetail) => void) | undefined;

  /**
   * Width of the blinking caret.
   * @default "0.6em"
   */
  "--caret-width"?: string | undefined;

  /**
   * Height of the blinking caret.
   * @default "1.1em"
   */
  "--caret-height"?: string | undefined;

  /**
   * Gap before the caret.
   * @default "1px"
   */
  "--caret-gap"?: string | undefined;

  /**
   * Color of the blinking caret.
   * @default "currentColor"
   */
  "--caret-color"?: string | undefined;

  /**
   * Duration of one caret blink cycle.
   * @default "1s"
   */
  "--caret-blink"?: string | undefined;
};

declare const HighlightStream: Component<
  HighlightStreamProps,
  {
    /** Scroll a given line into the rendered window. */
    scrollToLine(line: number): void;
  }
>;
type HighlightStream = ReturnType<typeof HighlightStream>;
export default HighlightStream;
