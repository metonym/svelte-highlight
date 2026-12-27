<script>
  /** @type {import("./ToolbarButton.svelte.d.ts").ToolbarButtonProps} */
  const {
    label,
    pressed,
    href,
    class: className,
    children,
    ...rest
  } = $props();

  // A link can't be pressed, so only a button gets aria-pressed.
  const attrs = $derived(
    /** @type {Record<string, unknown>} */ ({
      ...(href ? {} : { type: "button", "aria-pressed": pressed }),
      title: label,
      ...rest,
    }),
  );
</script>

<svelte:element
  this={href ? "a" : "button"}
  {href}
  aria-label={label}
  {...attrs}
  class={["shl-toolbar-button", className]}
  >{@render children?.()}</svelte:element
>

<style>
  .shl-toolbar-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--toolbar-button-gap, 0.4em);
    min-width: var(--toolbar-button-size, 2em);
    height: var(--toolbar-button-size, 2em);
    padding: var(--toolbar-button-padding, 0.3em);
    background: var(--toolbar-button-background, transparent);
    color: var(
      --toolbar-button-color,
      color-mix(in srgb, currentColor 72%, transparent)
    );
    border-radius: var(--toolbar-button-border-radius, 6px);
    border: var(--toolbar-button-border, none);
    font: inherit;
    font-size: var(--toolbar-button-font-size, inherit);
    line-height: 1;
    text-decoration: none;
    cursor: pointer;
    transition:
      background-color 120ms ease,
      color 120ms ease;
  }

  .shl-toolbar-button:hover {
    background: var(
      --toolbar-button-hover-background,
      color-mix(in srgb, currentColor 12%, transparent)
    );
    color: inherit;
  }

  .shl-toolbar-button[aria-pressed="true"],
  .shl-toolbar-button:active {
    background: var(
      --toolbar-button-pressed-background,
      color-mix(in srgb, currentColor 18%, transparent)
    );
    color: inherit;
  }

  .shl-toolbar-button:focus-visible {
    color: inherit;
    outline: 2px solid currentColor;
    outline-offset: 1px;
  }

  @media (prefers-reduced-motion: reduce) {
    .shl-toolbar-button {
      transition: none;
    }
  }
</style>
