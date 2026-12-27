import type { Component } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type { DiffController } from "./diff-controller";

export type DiffStatsProps = Omit<
  HTMLAttributes<HTMLSpanElement>,
  "children"
> & {
  /**
   * A controller from `createDiffController`. Shows +additions,
   * −deletions, the change count, and the position after navigating.
   */
  diff: DiffController;
};

declare const DiffStats: Component<DiffStatsProps>;
type DiffStats = ReturnType<typeof DiffStats>;
export default DiffStats;
