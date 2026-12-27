import type { Component, Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type {
  CodeRegionProps,
  HighlightChildrenProps,
  HighlightDetail,
  LangtagProps,
} from "./Highlight.svelte";
import type { LanguageName } from "./languages";

export interface HighlightAutoDetail extends HighlightDetail {
  /** The detected language name, e.g. `"css"`. */
  language: string;

  /**
   * Runner-up candidate and its relevance score; `undefined` when no other
   * candidate scored above zero.
   */
  secondBest?: { language: string | undefined; relevance: number } | undefined;
}

export type HighlightAutoProps = Omit<
  HTMLAttributes<HTMLPreElement>,
  "children"
> &
  LangtagProps &
  CodeRegionProps & {
    /** Code to highlight. */
    code: any;

    /**
     * Detect among these grammars only. Skips the fingerprint step and
     * loads each named grammar on demand. Use canonical names.
     * @example ["javascript", "typescript"]
     */
    languageNames?: (LanguageName | (string & {}))[] | undefined;

    /**
     * Called when a detection result renders. Not called for the
     * plain-text placeholder shown during SSR and while grammars load.
     */
    onhighlight?: ((detail: HighlightAutoDetail) => void) | undefined;

    /** Replaces the rendered `<pre>`, e.g. with `LineNumbers`. */
    children?: Snippet<[props: HighlightChildrenProps]> | undefined;
  };

/**
 * Detects the language of `code`. It scores the code against a small
 * fingerprint index, loads only a few likely grammars, and lets the
 * relevance engine pick among them and every grammar already registered.
 *
 * Renders plain text during SSR and until the grammars load. To render
 * highlighted code on the server, use `HighlightAutoSync.svelte`.
 */
declare const HighlightAuto: Component<HighlightAutoProps>;
type HighlightAuto = ReturnType<typeof HighlightAuto>;
export default HighlightAuto;
