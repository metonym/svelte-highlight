<script>
  import { THEME_MODULE_NAME, THEME_NAME } from "@www/constants";
  import { Highlight, CopyButton } from "svelte-highlight";
  import svelte from "svelte-highlight/languages/svelte";

  const code = `<script>
  import Highlight, { CopyButton } from "svelte-highlight";
  import typescript from "svelte-highlight/languages/typescript";
  import ${THEME_MODULE_NAME} from "svelte-highlight/styles/${THEME_NAME}";

  const code = "const add = (a: number, b: number) => a + b";
<\/script>

<svelte:head>
  {@html ${THEME_MODULE_NAME}}
</svelte:head>

<div style="position: relative">
  <Highlight language={typescript} {code} />
  <CopyButton {code} --copy-right="2em">
    {#snippet children({ copied })}
      {copied ? "Copied!" : "Copy"}
    {/snippet}
  </CopyButton>
</div>`;
</script>

<div style="position: relative">
  <Highlight language={svelte} {code} class={THEME_MODULE_NAME} />
  <CopyButton {code} --copy-right="2em">
    {#snippet children({ copied })}
      {#if copied}
        Copied!
      {:else}
        Copy
      {/if}
    {/snippet}
  </CopyButton>
</div>
