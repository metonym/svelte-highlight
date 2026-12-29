import type { SvelteComponentTyped } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type { diffStats } from "./diff";
import type { Annotation, DiffController, DiffEvents } from "./diff-controller";
import type { FilePatch } from "./diff-edits";
import type { LanguageType } from "./languages";

export type HighlightDiffProps = HTMLAttributes<HTMLDivElement> & {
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
   * highlight.js language module.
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

  /** @default "default" */
  palette?: "default" | "colorblind" | undefined;

  /** Show the change overview strip. @default true */
  minimap?: boolean | undefined;

  /** Render only the rows in view; `"auto"` virtualizes past 500 rows. @default "auto" */
  virtualize?: "auto" | boolean | undefined;

  /** Extra rows rendered above and below the viewport. @default 10 */
  overscan?: number | undefined;

  /** Spaces per tab. @default 4 */
  tabSize?: number | undefined;
};

export type HighlightDiffEvents = {
  /** Fired when the counts change. */
  stats: CustomEvent<ReturnType<typeof diffStats>>;
  navigate: CustomEvent<DiffEvents["navigate"]>;
  /** Fired on every accept/reject, with the resulting text. */
  review: CustomEvent<DiffEvents["review"]>;
};

export default class HighlightDiff extends SvelteComponentTyped<
  HighlightDiffProps,
  HighlightDiffEvents,
  Record<string, never>
> {
  /** The controller, for composing with `DiffView`, `DiffMinimap`, `DiffStats`. */
  diff: DiffController;
  nextChange(): DiffEvents["navigate"] | undefined;
  prevChange(): DiffEvents["navigate"] | undefined;
  expandAll(): void;
  collapseAll(): void;
  decideAll(decision: "accepted" | "rejected"): void;
  /** The text with rejected changes reverted. */
  getResult(): string;
  getPatch(paths?: {
    oldPath?: string | undefined;
    newPath?: string | undefined;
  }): string;
}
