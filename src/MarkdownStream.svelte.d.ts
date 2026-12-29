import type { Component, Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type { FenceSegment, MarkdownSegment } from "./fence";
import type { LanguageType } from "./languages";

export type MarkdownStreamProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  /**
   * Growing Markdown buffer. A value that doesn't extend the previous one
   * (e.g. a regenerated reply) replaces it.
   * @default ""
   */
  text?: string | undefined;

  /**
   * Stream finished; a trailing unclosed fence is treated as closed.
   * @default false
   */
  done?: boolean | undefined;

  /**
   * Resolves a fence's language, cached per name. Plaintext is used while
   * loading and when it returns `undefined` or rejects.
   * @default resolves via `loadLanguage`, falling back to plaintext
   */
  resolveLanguage?:
    | ((
        lang: string | undefined,
        segment: FenceSegment,
      ) =>
        | LanguageType<string>
        | Promise<LanguageType<string> | undefined>
        | undefined)
    | undefined;

  /**
   * Show a blinking caret in the open fence while streaming.
   * @default true
   */
  caret?: boolean | undefined;

  /**
   * Keep streaming fences scrolled to the bottom unless the user scrolls away.
   * @default true
   */
  autoScroll?: boolean | undefined;

  /**
   * Screen-reader announcement (once, by the last fence) when `done`
   * becomes `true`. `""` disables it.
   * @default "Code finished streaming"
   */
  doneText?: string | undefined;

  /** Called once per fence, when it first appears. */
  onfence?:
    ((detail: { id: number; lang: string | undefined }) => void) | undefined;

  /** Called when `done` becomes `true`. */
  ondone?: (() => void) | undefined;

  /** Renders the text between fences, e.g. with a Markdown renderer. */
  prose?:
    | Snippet<[props: { segment: MarkdownSegment & { kind: "text" } }]>
    | undefined;

  /**
   * Renders each fence. `language` is the resolved one, or plaintext while
   * it loads and when it's unknown.
   */
  fence?:
    | Snippet<
        [props: { segment: FenceSegment; language: LanguageType<string> }]
      >
    | undefined;

  /**
   * Space between prose and fence segments.
   * @default "1em"
   */
  "--md-gap"?: string | undefined;

  /**
   * `white-space` of the default prose block.
   * @default "pre-wrap"
   */
  "--md-text-white-space"?: string | undefined;
};

declare const MarkdownStream: Component<MarkdownStreamProps>;
type MarkdownStream = ReturnType<typeof MarkdownStream>;
export default MarkdownStream;
