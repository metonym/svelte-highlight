import type { SvelteComponentTyped } from "svelte";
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

    /** Bindable `<code>` element. Set after mount. */
    codeElement?: HTMLElement | undefined;
  };

export type LangTagEvents = {};

export type LangTagSlots = {};

export default class LangTag extends SvelteComponentTyped<
  LangTagProps,
  LangTagEvents,
  LangTagSlots
> {}
