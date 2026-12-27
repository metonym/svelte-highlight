import type { Component } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type { DiffController } from "./diff-controller";

export type DiffMinimapProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  /**
   * A controller from `createDiffController`. Shows one mark per change
   * and the area a `DiffView` on it shows. Click to jump.
   */
  diff: DiffController;
};

declare const DiffMinimap: Component<DiffMinimapProps>;
type DiffMinimap = ReturnType<typeof DiffMinimap>;
export default DiffMinimap;
