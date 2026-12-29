import type { Component, Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";

export type CodeWindowProps = HTMLAttributes<HTMLDivElement> & {
  /** Window chrome style. @default "macos" */
  variant?: "macos" | "terminal" | "plain" | undefined;

  /** Title bar text, also set as its `title` tooltip. @default "" */
  title?: string | undefined;

  /**
   * Accessible name for the code region inside the window. `title` wins
   * when set. The inner block (`Highlight`, `LineNumbers`, `AnsiOutput`,
   * ...) takes it as its default `label`.
   */
  label?: string | undefined;

  /** Content for the trailing end of the title bar. */
  titlebar?: Snippet | undefined;

  /** The code block to frame. */
  children?: Snippet | undefined;

  /** Window body background. @default "#1e1e1e" */
  "--window-background"?: string | undefined;

  /** Window border. @default "1px solid rgba(255, 255, 255, 0.1)" */
  "--window-border"?: string | undefined;

  /** Window corner radius. @default "0" */
  "--window-radius"?: string | undefined;

  /** Title bar gap. @default "0.5em" */
  "--titlebar-gap"?: string | undefined;

  /** Title bar padding. @default "0.65em 1em" */
  "--titlebar-padding"?: string | undefined;

  /** Title bar background. @default "#2d2d2d" */
  "--titlebar-background"?: string | undefined;

  /** Title bar bottom border. @default "1px solid rgba(255, 255, 255, 0.1)" */
  "--titlebar-border"?: string | undefined;

  /** Title bar text color. @default "rgba(255, 255, 255, 0.6)" */
  "--titlebar-color"?: string | undefined;

  /** Title bar font family. @default "system-ui, -apple-system, sans-serif" */
  "--titlebar-font-family"?: string | undefined;

  /** Title bar font size. @default "0.8125em" */
  "--titlebar-font-size"?: string | undefined;

  /** Title bar line height. @default "normal" */
  "--titlebar-line-height"?: string | undefined;

  /** Traffic-light dot gap. @default "0.5em" */
  "--dot-gap"?: string | undefined;

  /** Traffic-light dot size. @default "0.75em" */
  "--dot-size"?: string | undefined;

  /** Close dot color. @default "#ff5f56" */
  "--dot-close"?: string | undefined;

  /** Minimize dot color. @default "#ffbd2e" */
  "--dot-minimize"?: string | undefined;

  /** Maximize dot color. @default "#27c93f" */
  "--dot-maximize"?: string | undefined;

  /** Terminal prompt font family. @default "ui-monospace, monospace" */
  "--prompt-font-family"?: string | undefined;

  /** Terminal prompt font weight. @default 700 */
  "--prompt-font-weight"?: string | number | undefined;

  /** Terminal prompt color. @default "inherit" */
  "--prompt-color"?: string | undefined;
};

declare const CodeWindow: Component<CodeWindowProps>;
type CodeWindow = ReturnType<typeof CodeWindow>;
export default CodeWindow;
