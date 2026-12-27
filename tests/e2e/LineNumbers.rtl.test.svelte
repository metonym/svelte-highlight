<script lang="ts">
  import Highlight, { LineNumbers } from "svelte-highlight";
  import typescript from "svelte-highlight/languages/typescript";
  import horizonDark from "svelte-highlight/styles/horizon-dark";

  const code = `const a = 1;
const b = 2;
const c = 3;`;
</script>

<svelte:head>{@html horizonDark}</svelte:head>

<div dir="rtl">
  <Highlight language={typescript} {code}>
    {#snippet children({ highlighted })}
      <LineNumbers {highlighted} />
    {/snippet}
  </Highlight>
</div>
