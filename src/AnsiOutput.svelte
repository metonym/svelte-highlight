<script>
  import { getContext } from "svelte";
  import { createAnsiOutput } from "./ansi-output.js";
  import { CODE_REGION } from "./code-region.js";

  /** @type {import("./AnsiOutput.svelte.d.ts").AnsiOutputProps} */
  const { text, autoContrast = true, wrap = false, label, ...rest } = $props();

  /** @type {import("./code-region.d.ts").CodeRegion | undefined} */
  const region = getContext(CODE_REGION);

  const output = createAnsiOutput();
  // `update` patches and returns one array, so copy it: `$derived` skips
  // updates when the reference is the same.
  const segments = $derived([
    ...output.update(String(text ?? ""), autoContrast),
  ]);
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<pre
  tabindex="0"
  role="region"
  aria-label={label ?? region?.label ?? "Terminal output"}
  {...rest}
  class={[rest.class ?? "ansi", { wrap }]}><code
    >{#each segments as segment}{#if segment.link}<a
      href={segment.link}
      rel="noopener noreferrer"
      class={segment.class}
      style={segment.style}>{segment.text}</a
    >{:else}<span class={segment.class} style={segment.style}
      >{segment.text}</span
    >{/if}{/each}</code
  ></pre>

<style>
  /* Draw the ring inside, or a clipping parent hides it in Safari. */
  .ansi:focus-visible {
    outline-offset: -2px;
  }

  .ansi {
    margin: 0;
    direction: ltr;
    overflow: auto;
    padding: var(--ansi-padding, 1em);
    background: var(--ansi-background, #1e1e1e);
    color: var(--ansi-foreground, #d4d4d4);
    font-family: var(
      --ansi-font-family,
      ui-monospace,
      "SFMono-Regular",
      "Menlo",
      monospace
    );
    font-size: var(--ansi-font-size, 0.875em);
    line-height: var(--ansi-line-height, 1.5);
    tab-size: var(--ansi-tab-size, 4);
  }

  .ansi.wrap {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  .bold {
    font-weight: var(--ansi-bold-weight, 700);
  }

  .dim {
    opacity: var(--ansi-dim-opacity, 0.5);
  }

  .italic {
    font-style: italic;
  }

  .ansi a {
    color: inherit;
    text-decoration: none;
  }

  .ansi .underline {
    text-decoration: underline;
  }

  .ansi .strikethrough {
    text-decoration: line-through;
  }

  .ansi .underline.strikethrough {
    text-decoration: underline line-through;
  }
</style>
