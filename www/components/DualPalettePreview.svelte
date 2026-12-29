<script>
  import { Toggle } from "carbon-components-svelte";
  import Highlight, { HighlightStyle } from "svelte-highlight";
  import typescript from "svelte-highlight/languages/typescript";
  import atomOneDark from "svelte-highlight/themes/atom-one-dark";
  import atomOneLight from "svelte-highlight/themes/atom-one-light";
  // Inline: Bun doesn't link a lazy page's CSS, and site-wide this resets
  // the other pages' theme colors.
  import baseCss from "svelte-highlight/themes/base.css" with { type: "text" };

  const code = `interface User {
  id: number;
  name: string;
}

const greet = (user: User): string => {
  return \`Hello, \${user.name}!\`;
};`;

  const modes = ["auto", "light", "dark", "selector"];

  /** @type {"auto" | "light" | "dark" | "selector"} */
  let mode = "auto";

  // "selector" mode gates dark styles on `[data-theme="dark"]`.
  let darkSelectorOn = false;

  const selector = '[data-theme="dark"]';

  $: resolvedMode = mode === "selector" ? selector : mode;
  $: dataTheme = mode === "selector" && darkSelectorOn ? "dark" : undefined;
</script>

<svelte:head>{@html `<style>${baseCss}</style>`}</svelte:head>

<div class="controls">
  <fieldset>
    <legend>mode</legend>
    {#each modes as value}
      <button
        type="button"
        class="mode-button"
        class:selected={mode === value}
        on:click={() => (mode = value)}
      >
        {value}
      </button>
    {/each}
  </fieldset>

  {#if mode === "selector"}
    <Toggle
      bind:toggled={darkSelectorOn}
      labelText={`apply ${selector}`}
      labelA="Off"
      labelB="On"
      size="sm"
    />
  {/if}
</div>

<p class="hint">
  {#if mode === "auto"}
    Following your OS / browser <code>prefers-color-scheme</code>, resolved via
    <code>light-dark()</code>. Switch your system theme to see it flip.
  {:else if mode === "light" || mode === "dark"}
    Forcing the <strong>{mode}</strong> theme.
  {:else}
    Dark block is gated behind <code>{selector}</code> on an ancestor — toggle the
    checkbox above.
  {/if}
</p>

<div data-theme={dataTheme}>
  <HighlightStyle light={atomOneLight} dark={atomOneDark} mode={resolvedMode}>
    <Highlight language={typescript} {code} />
  </HighlightStyle>
</div>

<style>
  .controls {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    align-items: center;
    margin-bottom: 1rem;
  }

  fieldset {
    display: flex;
    gap: 0.75rem;
    align-items: center;
    border: 1px solid var(--cds-border-strong-01, #8d8d8d);
    border-radius: 4px;
    padding: 0.25rem 0.75rem;
  }

  legend {
    padding: 0 0.25rem;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .mode-button {
    cursor: pointer;
    border: 1px solid var(--cds-border-strong-01, #8d8d8d);
    border-radius: 4px;
    background: transparent;
    color: inherit;
    padding: 0.25rem 0.625rem;
    font: inherit;
    font-size: 0.875rem;
  }

  .mode-button.selected {
    background: var(--cds-button-primary, #0f62fe);
    border-color: var(--cds-button-primary, #0f62fe);
    color: var(--cds-text-on-color, #ffffff);
  }

  .hint {
    margin-bottom: 1rem;
    font-size: 0.875rem;
    opacity: 0.8;
  }

  code {
    font-family: var(--cds-code-02-font-family, monospace);
  }
</style>
