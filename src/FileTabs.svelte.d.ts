import type { Component, Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";

export type FileTabsProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "onchange"
> & {
  /**
   * Tab labels.
   * @example ["App.svelte", "index.js"]
   */
  files: string[];

  /**
   * Active file (`bind:active`). If it is removed from `files`, the tab at
   * the same index (clamped) is selected; unknown values select `files[0]`.
   * @default files[0]
   */
  active?: string | undefined;

  /**
   * Called when the reader picks a tab, and when `active` moves because
   * `files` no longer has it.
   */
  onchange?: ((detail: { active: string }) => void) | undefined;

  /** The active file's code. `active` is `undefined` without `files`. */
  children?: Snippet<[props: { active: string | undefined }]> | undefined;

  /** Gap between tabs. @default 0 */
  "--file-tabs-gap"?: string | number | undefined;

  /** Tab strip background. @default "inherit" */
  "--file-tabs-background"?: string | undefined;

  /** Width of the tab strip's overflow scroll shadow. @default "1.5rem" */
  "--tab-overflow-fade"?: string | undefined;

  /** Tab padding. @default "0.5em 1em" */
  "--tab-padding"?: string | undefined;

  /** Inactive tab text color. @default "inherit" */
  "--tab-color"?: string | undefined;

  /** Inactive tab background. @default "transparent" */
  "--tab-background"?: string | undefined;

  /** Inactive tab opacity. Active/hovered tabs stay opaque. @default 0.55 */
  "--tab-inactive-opacity"?: string | number | undefined;

  /** Active tab text color. @default the highlighted code's color */
  "--tab-active-color"?: string | undefined;

  /** Active tab background. @default the highlighted code's background */
  "--tab-active-background"?: string | undefined;

  /** Keyboard focus outline. @default "2px solid currentColor" */
  "--tab-focus-outline"?: string | undefined;
};

declare const FileTabs: Component<FileTabsProps, {}, "active">;
type FileTabs = ReturnType<typeof FileTabs>;
export default FileTabs;
