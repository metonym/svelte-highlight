import type { Component, Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";

export type CodeToolbarProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Language badge text. Omitted entirely when unset.
   */
  languageName?: string | undefined;

  /**
   * File name shown before the badge, with a `title` attribute for
   * truncation.
   * @default ""
   */
  title?: string | undefined;

  /**
   * Whether the toolbar sticks to the top of its scrolling ancestor via
   * `position: sticky`.
   * @default true
   */
  sticky?: boolean | undefined;

  /**
   * Accessible name for the `role="toolbar"` root. Omitted when unset.
   */
  label?: string | undefined;

  /** Content after the badge, such as a status or a branch name. */
  start?: Snippet | undefined;

  /** Buttons at the end of the bar. */
  children?: Snippet | undefined;

  /**
   * Tint painted over the theme background.
   * @default "color-mix(in srgb, currentColor 5%, transparent)"
   */
  "--toolbar-background"?: string | undefined;

  /**
   * Text color of the toolbar content. Defaults to the theme's text color.
   * @default "inherit"
   */
  "--toolbar-color"?: string | undefined;

  /**
   * Toolbar bottom border.
   * @default "1px solid color-mix(in srgb, currentColor 14%, transparent)"
   */
  "--toolbar-border"?: string | undefined;

  /**
   * Toolbar padding.
   * @default "0.25em 0.375em 0.25em 1em"
   */
  "--toolbar-padding"?: string | undefined;

  /**
   * Gap between the title, badge and controls.
   * @default "0.75em"
   */
  "--toolbar-gap"?: string | undefined;

  /**
   * Minimum height of the toolbar.
   * @default "2.75em"
   */
  "--toolbar-height"?: string | undefined;

  /**
   * Toolbar font family.
   * @default "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
   */
  "--toolbar-font-family"?: string | undefined;

  /**
   * Toolbar font size.
   * @default "0.8125em"
   */
  "--toolbar-font-size"?: string | undefined;

  /**
   * Stacking order of a sticky toolbar.
   * @default 3
   */
  "--toolbar-z-index"?: string | number | undefined;

  /**
   * Language badge background.
   * @default "color-mix(in srgb, currentColor 10%, transparent)"
   */
  "--langtag-background"?: string | undefined;

  /**
   * Language badge text color.
   * @default "color-mix(in srgb, currentColor 72%, transparent)"
   */
  "--langtag-color"?: string | undefined;

  /**
   * Language badge padding.
   * @default "0.375em 0.625em"
   */
  "--langtag-padding"?: string | undefined;

  /**
   * Language badge corner radius.
   * @default "999px"
   */
  "--langtag-border-radius"?: string | undefined;

  /**
   * Language badge font size.
   * @default "0.875em"
   */
  "--langtag-font-size"?: string | undefined;
};

declare const CodeToolbar: Component<CodeToolbarProps>;
type CodeToolbar = ReturnType<typeof CodeToolbar>;
export default CodeToolbar;
