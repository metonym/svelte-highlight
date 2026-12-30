<script>
  /** @type {"macos" | "terminal" | "plain"} */
  export let variant = "macos";

  /** @type {string} */
  export let title = "";

  /**
   * Accessible name for the code region inside the window. `title` wins
   * when set. Without either, the inner block keeps its own default.
   * @type {string | undefined}
   */
  export let label = undefined;

  import { setContext } from "svelte";
  import { writable } from "svelte/store";
  import { CODE_REGION } from "./code-region.js";

  /** @type {import("svelte/store").Writable<string | undefined>} */
  const regionLabel = writable(undefined);
  setContext(CODE_REGION, regionLabel);
  $: regionLabel.set(title || label);
</script>

<div {...$$restProps} class={$$restProps.class ?? `code-window ${variant}`}>
  <div class="titlebar">
    {#if variant === "macos"}
      <span class="titlebar-lead">
        <span class="dots" aria-hidden="true">
          <span class="dot close"></span>
          <span class="dot minimize"></span>
          <span class="dot maximize"></span>
        </span>
      </span>
    {:else if variant === "terminal"}
      <span class="titlebar-lead">
        <span class="prompt" aria-hidden="true">&gt;_</span>
      </span>
    {/if}

    {#if title}
      <span class="title" {title}>{title}</span>
    {/if}

    {#if variant !== "plain"}
      <span class="titlebar-end"><slot name="titlebar" /></span>
    {:else}
      <slot name="titlebar" />
    {/if}
  </div>

  <div class="content">
    <slot />
  </div>
</div>

<style>
  .code-window {
    overflow: hidden;
    background: var(--window-background, #1e1e1e);
    border: var(--window-border, 1px solid rgba(255, 255, 255, 0.1));
    border-radius: var(--window-radius, 0);
  }

  .titlebar {
    position: relative;
    display: flex;
    align-items: center;
    gap: var(--titlebar-gap, 0.5em);
    padding: var(--titlebar-padding, 0.65em 1em);
    background: var(--titlebar-background, #2d2d2d);
    border-bottom: var(--titlebar-border, 1px solid rgba(255, 255, 255, 0.1));
    color: var(--titlebar-color, rgba(255, 255, 255, 0.6));
    font-family: var(
      --titlebar-font-family,
      system-ui,
      -apple-system,
      sans-serif
    );
    font-size: var(--titlebar-font-size, 0.8125em);
    /* The title clips overflow, so an inherited line-height: 1 cuts off
       descenders. normal always fits the glyphs. */
    line-height: var(--titlebar-line-height, normal);
  }

  .dots {
    display: flex;
    align-items: center;
    gap: var(--dot-gap, 0.5em);
  }

  .dot {
    width: var(--dot-size, 0.75em);
    height: var(--dot-size, 0.75em);
    border-radius: 50%;
  }

  .dot.close {
    background: var(--dot-close, #ff5f56);
  }

  .dot.minimize {
    background: var(--dot-minimize, #ffbd2e);
  }

  .dot.maximize {
    background: var(--dot-maximize, #27c93f);
  }

  .prompt {
    font-family: var(--prompt-font-family, ui-monospace, monospace);
    font-weight: var(--prompt-font-weight, 700);
    color: var(--prompt-color, inherit);
  }

  .titlebar-lead,
  .titlebar-end {
    display: flex;
    align-items: center;
    flex: 1 1 0;
    min-width: 0;
  }

  .titlebar-end {
    justify-content: flex-end;
  }

  .title {
    /* Equal-width lead/end siblings keep this centered in the leftover space. */
    flex: 1 1 0;
    min-width: 0;
    text-align: center;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    pointer-events: none;
  }

  .plain .title {
    position: static;
    left: auto;
    transform: none;
    max-width: 100%;
  }

  .content {
    overflow: auto;
  }
</style>
