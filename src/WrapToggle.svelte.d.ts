import type { Component, Snippet } from "svelte";
import type { ToolbarButtonProps } from "./ToolbarButton.svelte";

export type WrapToggleProps = Omit<
  ToolbarButtonProps,
  "label" | "pressed" | "href" | "children"
> & {
  /**
   * Whether wrapping is enabled. Bindable.
   * @default false
   */
  wrap?: boolean | undefined;

  /**
   * `aria-label` and `title`. The label stays the same when pressed; `aria-pressed` carries the state.
   * @default "Wrap"
   */
  label?: string | undefined;

  /** Replaces the wrap icon. */
  children?: Snippet<[state: { wrap: boolean }]> | undefined;

  /* Style it with the `--toolbar-button-*` variables of `ToolbarButton`. */
};

declare const WrapToggle: Component<WrapToggleProps, {}, "wrap">;
type WrapToggle = ReturnType<typeof WrapToggle>;
export default WrapToggle;
