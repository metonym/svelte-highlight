import type { Component } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type { CodeRegionProps, LangtagProps } from "./Highlight.svelte";
import type { LanguageName } from "./languages";

export type LangTagProps = HTMLAttributes<HTMLPreElement> &
  LangtagProps &
  CodeRegionProps & {
    /** Code to highlight. */
    code: any;

    /** Highlighted HTML. When empty, `code` is rendered as escaped text. */
    highlighted: string;

    /** Language name. @default "plaintext" */
    languageName?: LanguageName | (string & {}) | undefined;

    /**
     * The `<code>` element, for `Highlight` to paint.
     * @internal
     */
    codeElement?: HTMLElement | undefined;
  };

declare const LangTag: Component<LangTagProps, {}, "codeElement">;
type LangTag = ReturnType<typeof LangTag>;
export default LangTag;
