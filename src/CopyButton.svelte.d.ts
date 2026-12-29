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
  copy?: ((code: string) => void | Promise<void>) | undefined;

  /**
   * Transform `code` before `copy`; `oncopy` gets the result.
   * @default (code) => code
   */
  transform?: ((code: string) => string) | undefined;

  /** How long the "copied" state lasts (ms). @default 2000 */
  timeout?: number | undefined;

  /** Button `aria-label`. @default "Copy" */
  label?: string | undefined;

  /**
   * Button `aria-label` while copied. Also announced to screen readers.
   * @default "Copied!"
   */
  copiedText?: string | undefined;

  /** Announced to screen readers when the copy fails. @default "Copy failed" */
  errorText?: string | undefined;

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
  "--copy-top"?: string | undefined;

  /** Right offset. @default "0.5em" */
  "--copy-right"?: string | undefined;

  /** Button size. @default "2em" */
  "--copy-size"?: string | undefined;

  /** Button padding. @default "0.5em" */
  "--copy-padding"?: string | undefined;

  /** Button background. @default "inherit" */
  "--copy-background"?: string | undefined;

  /** Button background on hover inside `CodeToolbar`. @default "color-mix(in srgb, currentColor 12%, transparent)" */
  "--copy-hover-background"?: string | undefined;

  /** Button color. @default "inherit" */
  "--copy-color"?: string | undefined;

  /** Button border radius. @default "4px" */
  "--copy-border-radius"?: string | undefined;

  /** Button border. @default "none" */
  "--copy-border"?: string | undefined;

  /** Button z-index. @default 2 */
  "--copy-z-index"?: string | number | undefined;
};

declare const CopyButton: Component<CopyButtonProps>;
type CopyButton = ReturnType<typeof CopyButton>;
export default CopyButton;
