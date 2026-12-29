import type { Component } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type { diffStats } from "./diff";
import type { Annotation, DiffController, DiffEvents } from "./diff-controller";
import type { FilePatch } from "./diff-edits";
import type { LanguageType } from "./languages";

export type HighlightDiffProps = Omit<
  HTMLAttributes<HTMLElement>,
  "children"
> & {
  /** Original text. @default "" */
  before?: string | undefined;

  /** New text. With `streaming`, it may still be growing. @default "" */
  after?: string | undefined;

  /**
   * A parsed file patch (from `parsePatch`) to show instead of
   * `before`/`after`. Lines outside its hunks show as folds that can't expand.
   * @default null
   */
  patch?: FilePatch | null | undefined;

  /**
   * Language module.
   * @example
   * import typescript from "svelte-highlight/languages/typescript";
   */
  language: LanguageType<string>;

  /** Supports `bind:view` (the v key toggles it). @default "unified" */
  view?: "unified" | "split" | undefined;

  /** Unchanged lines kept around each change. @default 3 */
  context?: number | undefined;

  /** Highlight changed words inside paired lines. @default true */
  wordDiff?: boolean | undefined;

  /** Treat lines that differ only in whitespace as unchanged. @default false */
  ignoreWhitespace?: boolean | undefined;

  /** Show moved blocks as moves instead of delete + add. @default true */
  detectMoves?: boolean | undefined;

  /**
   * `after` is still streaming in: the part of `before` it hasn't reached
   * shows as pending, and rows behind the last long unchanged run freeze.
   * @default false
   */
  streaming?: boolean | undefined;

  /** While streaming, keep the newest row in view. @default true */
  follow?: boolean | undefined;

  /** Show accept/reject buttons on each change. @default false */
  review?: boolean | undefined;

  /** Wrap long lines instead of scrolling sideways. @default false */
  wrap?: boolean | undefined;

  /** Notes shown below their lines. @default [] */
  annotations?: Annotation[] | undefined;

  /**
   * `"colorblind"` uses blue and orange instead of green and red.
   * @default "default"
   */
  palette?: "default" | "colorblind" | undefined;

  /** Show the change overview strip. @default true */
  minimap?: boolean | undefined;

  /** Render only the rows in view; `"auto"` virtualizes past 500 rows. @default "auto" */
  virtualize?: "auto" | boolean | undefined;

  /** Extra rows rendered above and below the viewport. @default 10 */
  overscan?: number | undefined;

  /** Spaces per tab. @default 4 */
  tabSize?: number | undefined;

  /** Called when the counts change. */
  onstats?: ((stats: ReturnType<typeof diffStats>) => void) | undefined;

  /** Called when the reader moves to a change. */
  onnavigate?: ((detail: DiffEvents["navigate"]) => void) | undefined;

  /** Called on every accept/reject, with the resulting text. */
  onreview?: ((detail: DiffEvents["review"]) => void) | undefined;
};

declare const HighlightDiff: Component<
  HighlightDiffProps,
  {
    /**
     * The controller, e.g. for `diff.nextChange()` or `diff.result()`, and
     * for composing with `DiffView`, `DiffMinimap` and `DiffStats`.
     */
    readonly diff: DiffController;
  },
  "view"
>;
type HighlightDiff = ReturnType<typeof HighlightDiff>;
export default HighlightDiff;
