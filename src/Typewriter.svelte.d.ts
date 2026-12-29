import type { Component } from "svelte";
import type { HTMLAttributes } from "svelte/elements";

export type TypewriterProps = Omit<
  HTMLAttributes<HTMLPreElement>,
  "children" | "onprogress"
> & {
  /** `highlighted` from `Highlight`'s `children` snippet. @default "" */
  highlighted?: string | undefined;

  /** Milliseconds per character; `0` reveals everything at once. @default 30 */
  speed?: number | undefined;

  /** Pause with `false`; resume picks up where it left off. @default true */
  play?: boolean | undefined;

  /**
   * Maps elapsed-time fraction (0-1) to revealed fraction (0-1). Changes
   * pacing only; total duration stays `speed * total`.
   * @default linear
   */
  easing?: ((t: number) => number) | undefined;

  /** Reveal one character or one word per step. @default "char" */
  granularity?: "char" | "word" | undefined;

  /** Called when typing finishes. */
  ondone?: (() => void) | undefined;

  /** Called each time more characters show. */
  onprogress?:
    ((detail: { revealed: number; total: number }) => void) | undefined;

  /**
   * Accessible name of the scrollable code region. Inside a `CodeWindow`,
   * the window's `title` or `label` is the default.
   * @default "Code"
   */
  label?: string | undefined;

  /** Width of the blinking caret. @default "0.6em" */
  "--caret-width"?: string | undefined;

  /** Height of the blinking caret. @default "1.1em" */
  "--caret-height"?: string | undefined;

  /** Gap between typed text and the caret. @default "1px" */
  "--caret-gap"?: string | undefined;

  /** Color of the blinking caret. @default "currentColor" */
  "--caret-color"?: string | undefined;

  /** Duration of one caret blink cycle. @default "1s" */
  "--caret-blink"?: string | undefined;
};

declare const Typewriter: Component<TypewriterProps>;
type Typewriter = ReturnType<typeof Typewriter>;
export default Typewriter;
