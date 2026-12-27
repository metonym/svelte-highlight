import type { Component, Snippet } from "svelte";
import type { HTMLButtonAttributes } from "svelte/elements";

export type CopyButtonProps = Omit<
  HTMLButtonAttributes,
  "children" | "oncopy" | "onerror"
> & {
  /** Text to copy. */
  code: string;

  /**
   * Copy handler.
   * @default (code) => navigator.clipboard.writeText(code)
   */
  copy?: (code: string) => void | Promise<void>;

  /**
   * Transform `code` before `copy`; `oncopy` gets the result.
   * @default (code) => code
   */
  transform?: (code: string) => string;

  /** How long the "copied" state lasts (ms). @default 2000 */
  timeout?: number;

  /** Button `aria-label`. @default "Copy" */
  label?: string | undefined;

  /**
   * Button `aria-label` while copied. Also announced to screen readers.
   * @default "Copied!"
   */
  copiedText?: string;

  /** Announced to screen readers when the copy fails. @default "Copy failed" */
  errorText?: string;

  /**
   * Overlay the container (`true`) or sit in normal flow (`false`).
   * Defaults to `false` inside `CodeToolbar`.
   * @default true
   */
  absolute?: boolean | undefined;

  /** Called after a successful copy. */
  oncopy?:
    | ((detail: {
        /** The code that was copied, after `transform` is applied. */
        code: string;
      }) => void)
    | undefined;

  /** Called when `transform` or `copy` throws or rejects. */
  onerror?: ((detail: { error: unknown }) => void) | undefined;

  /** Replaces the icon. */
  children?:
    | Snippet<
        [
          state: {
            /** `true` while the "copied" state is active. */
            copied: boolean;

            /** `true` while async `copy` is in flight. */
            copying: boolean;
          },
        ]
      >
    | undefined;

  /** Top offset. @default "0.5em" */
  "--copy-top"?: string;

  /** Right offset. @default "0.5em" */
  "--copy-right"?: string;

  /** Button size. @default "2em" */
  "--copy-size"?: string;

  /** Button padding. @default "0.5em" */
  "--copy-padding"?: string;

  /** Button background. @default "inherit" */
  "--copy-background"?: string;

  /** Button background on hover inside `CodeToolbar`. @default "color-mix(in srgb, currentColor 12%, transparent)" */
  "--copy-hover-background"?: string;

  /** Button color. @default "inherit" */
  "--copy-color"?: string;

  /** Button border radius. @default "4px" */
  "--copy-border-radius"?: string;

  /** Button border. @default "none" */
  "--copy-border"?: string;

  /** Button z-index. @default 2 */
  "--copy-z-index"?: string | number;
};

declare const CopyButton: Component<CopyButtonProps>;
type CopyButton = ReturnType<typeof CopyButton>;
export default CopyButton;
