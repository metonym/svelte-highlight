import type { SvelteComponentTyped } from "svelte";
import type { HTMLAttributes } from "svelte/elements";

export type AnsiOutputProps = HTMLAttributes<HTMLPreElement> & {
  /** Terminal output, including ANSI escape codes. */
  text: string;

  /** Flip text to black/white on low-contrast backgrounds. @default true */
  autoContrast?: boolean | undefined;

  /** Wrap long lines instead of horizontally scrolling. @default false */
  wrap?: boolean | undefined;

  /**
   * Accessible name of the scrollable output region. The region is
   * keyboard-focusable so keyboard users can scroll it. Inside a
   * `CodeWindow`, the window's `title` or `label` is the default.
   * @default "Terminal output"
   */
  label?: string | undefined;

  /** Output block padding. @default "1em" */
  "--ansi-padding"?: string | undefined;

  /** Output block background. @default "#1e1e1e" */
  "--ansi-background"?: string | undefined;

  /** Default text color. @default "#d4d4d4" */
  "--ansi-foreground"?: string | undefined;

  /** Monospace font family. @default "ui-monospace, SFMono-Regular, Menlo, monospace" */
  "--ansi-font-family"?: string | undefined;

  /** Font size. @default "0.875em" */
  "--ansi-font-size"?: string | undefined;

  /** Line height. @default 1.5 */
  "--ansi-line-height"?: string | number | undefined;

  /** Tab size. @default 4 */
  "--ansi-tab-size"?: string | number | undefined;

  /** Bold font weight. @default 700 */
  "--ansi-bold-weight"?: string | number | undefined;

  /** Dim opacity. @default 0.5 */
  "--ansi-dim-opacity"?: string | number | undefined;

  /** Standard black. @default "#000000" */
  "--ansi-black"?: string | undefined;
  /** Standard red. @default "#cd0000" */
  "--ansi-red"?: string | undefined;
  /** Standard green. @default "#00cd00" */
  "--ansi-green"?: string | undefined;
  /** Standard yellow. @default "#cdcd00" */
  "--ansi-yellow"?: string | undefined;
  /** Standard blue. @default "#0000ee" */
  "--ansi-blue"?: string | undefined;
  /** Standard magenta. @default "#cd00cd" */
  "--ansi-magenta"?: string | undefined;
  /** Standard cyan. @default "#00cdcd" */
  "--ansi-cyan"?: string | undefined;
  /** Standard white. @default "#e5e5e5" */
  "--ansi-white"?: string | undefined;
  /** Bright black. @default "#7f7f7f" */
  "--ansi-bright-black"?: string | undefined;
  /** Bright red. @default "#ff0000" */
  "--ansi-bright-red"?: string | undefined;
  /** Bright green. @default "#00ff00" */
  "--ansi-bright-green"?: string | undefined;
  /** Bright yellow. @default "#ffff00" */
  "--ansi-bright-yellow"?: string | undefined;
  /** Bright blue. @default "#5c5cff" */
  "--ansi-bright-blue"?: string | undefined;
  /** Bright magenta. @default "#ff00ff" */
  "--ansi-bright-magenta"?: string | undefined;
  /** Bright cyan. @default "#00ffff" */
  "--ansi-bright-cyan"?: string | undefined;
  /** Bright white. @default "#ffffff" */
  "--ansi-bright-white"?: string | undefined;
};

export type AnsiOutputEvents = {};

export type AnsiOutputSlots = {};

export default class AnsiOutput extends SvelteComponentTyped<
  AnsiOutputProps,
  AnsiOutputEvents,
  AnsiOutputSlots
> {}
