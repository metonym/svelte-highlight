import type { Component, Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type { Row } from "./diff";
import type { Annotation, DiffController } from "./diff-controller";

export interface DiffFoldProps {
  fold: NonNullable<Row["fold"]>;
  count: number | undefined;
  toggle: () => void;
}

export interface DiffActionsProps {
  change: number;
  decision: "accepted" | "rejected" | undefined;
  decide: (decision: "accepted" | "rejected" | undefined) => void;
}

export type DiffViewProps = Omit<HTMLAttributes<HTMLElement>, "children"> & {
  /** A controller from `createDiffController`. */
  diff: DiffController;

  /**
   * While streaming, keep the newest row in view until the reader scrolls.
   * @default true
   */
  follow?: boolean | undefined;

  /**
   * Show accept/reject buttons on each change. An `actions` snippet
   * shows without this.
   * @default false
   */
  review?: boolean | undefined;

  /**
   * Wrap long lines instead of scrolling each side sideways. Rows are
   * measured, so wrapped rows keep virtualization.
   * @default false
   */
  wrap?: boolean | undefined;

  /**
   * `"colorblind"` uses blue and orange instead of green and red.
   * @default "default"
   */
  palette?: "default" | "colorblind" | undefined;

  /**
   * Extra rows rendered above and below the viewport.
   * @default 10
   */
  overscan?: number | undefined;

  /**
   * Handle n/p (next/previous change), e/c (expand/collapse), v (view),
   * and a/r/u (accept/reject/undo, with `review`) while focused.
   * @default true
   */
  keyboard?: boolean | undefined;

  /**
   * Render only the rows in view. `"auto"` virtualizes past 500 rows, so
   * small diffs keep browser find (Ctrl/Cmd+F), printing, and server
   * rendering of every row.
   * @default "auto"
   */
  virtualize?: "auto" | boolean | undefined;

  /** Replaces a fold row. */
  fold?: Snippet<[props: DiffFoldProps]> | undefined;

  /** Replaces an annotation card. The row grows to fit it. */
  note?: Snippet<[props: { note: Annotation }]> | undefined;

  /** Controls shown on the first row of each change. */
  actions?: Snippet<[props: DiffActionsProps]> | undefined;
};

declare const DiffView: Component<DiffViewProps>;
type DiffView = ReturnType<typeof DiffView>;
export default DiffView;
