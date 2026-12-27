import type { Component, Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type {
  CodeRegionProps,
  HighlightChildrenProps,
  LangtagProps,
} from "./Highlight.svelte";
import type { HighlightAutoDetail } from "./HighlightAuto.svelte";
import type { LanguageName } from "./languages";

export type HighlightAutoSyncProps = Omit<
  HTMLAttributes<HTMLPreElement>,
  "children"
> &
  LangtagProps &
  CodeRegionProps & {
    /** Code to highlight. */
    code: any;

    /**
     * Candidate languages for auto-detection (improves speed and accuracy).
     * @example ["javascript", "typescript"]
     */
    languageNames?: (LanguageName | (string & {}))[] | undefined;

    /** Called when the highlighting result changes, including to empty. */
    onhighlight?: ((detail: HighlightAutoDetail) => void) | undefined;

    /** Replaces the rendered `<pre>`, e.g. with `LineNumbers`. */
    children?: Snippet<[props: HighlightChildrenProps]> | undefined;
  };

/**
 * Like `HighlightAuto`, but detects synchronously, on the server too. It
 * imports every grammar, so it adds several hundred KB to the page.
 */
declare const HighlightAutoSync: Component<HighlightAutoSyncProps>;
type HighlightAutoSync = ReturnType<typeof HighlightAutoSync>;
export default HighlightAutoSync;
