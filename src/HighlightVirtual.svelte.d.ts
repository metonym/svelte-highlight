import type { Component } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type { WindowChangeDetail } from "./HighlightStream.svelte";
import type { LanguageType } from "./languages";

export type HighlightVirtualProps = Omit<
  HTMLAttributes<HTMLPreElement>,
  "children"
> & {
  /** Code to render. */
  code: any;

  /**
   * Language module.
   * Import languages from `svelte-highlight/languages/*`.
   * @example
   * import typescript from "svelte-highlight/languages/typescript";
   */
  language: LanguageType<string>;

  /**
   * Extra lines rendered above and below the viewport.
   * @default 12
   */
  overscan?: number | undefined;

  /**
   * Lines between engine checkpoints.
   * @default 100
   */
  checkpointInterval?: number | undefined;

  /**
   * Tokenize the rest of the document in idle time after the first paint,
   * so far jumps don't stall. Costs memory for the whole document up front.
   * @default false
   */
  tokenizeAhead?: boolean | undefined;

  /**
   * Accessible name of the scrollable code region. The region is
   * keyboard-focusable so keyboard users can scroll it. Inside a
   * `CodeWindow`, the window's `title` or `label` is the default.
   * @default "Code"
   */
  label?: string | undefined;

  /** Called when the rendered window changes. */
  onwindowchange?: ((detail: WindowChangeDetail) => void) | undefined;

  /**
   * Called after each idle slice of `tokenizeAhead`, with how many lines
   * are tokenized so far. `through === lineCount` once it's done.
   */
  ontokenize?:
    ((detail: { through: number; lineCount: number }) => void) | undefined;
};

declare const HighlightVirtual: Component<
  HighlightVirtualProps,
  {
    /**
     * Scroll a given line into the rendered window, without animation.
     * `align` places it at the viewport's top (default) or middle.
     */
    scrollToLine(
      line: number,
      options?: { align?: "start" | "center" | undefined },
    ): void;
  }
>;
type HighlightVirtual = ReturnType<typeof HighlightVirtual>;
export default HighlightVirtual;
