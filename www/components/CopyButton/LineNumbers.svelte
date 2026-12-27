<script>
  import { THEME_MODULE_NAME, THEME_NAME } from "@www/constants";
  import { Highlight, CopyButton, LineNumbers } from "svelte-highlight";
  import svelte from "svelte-highlight/languages/svelte";

  const code = `<script>
  import Highlight, { CopyButton, LineNumbers } from "svelte-highlight";
  import typescript from "svelte-highlight/languages/typescript";
  import ${THEME_MODULE_NAME} from "svelte-highlight/styles/${THEME_NAME}";

  const code = "const add = (a: number, b: number) => a + b";
<\/script>

<svelte:head>
  {@html ${THEME_MODULE_NAME}}
</svelte:head>

<div style="position: relative">
  <Highlight language={typescript} {code}>
    {#snippet children({ highlighted })}
      <LineNumbers {highlighted} />
    {/snippet}
  </Highlight>
  <CopyButton {code} />
</div>`;
</script>

<div style="position: relative">
  <Highlight language={svelte} {code}>
    {#snippet children({ highlighted })}
      <LineNumbers class={THEME_MODULE_NAME} {highlighted} />
    {/snippet}
  </Highlight>
  <CopyButton {code} />
</div>
