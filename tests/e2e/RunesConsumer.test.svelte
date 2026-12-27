<script lang="ts">
  import { CopyButton, FileTabs, WrapToggle } from "svelte-highlight";

  let active = $state<string>();
  let wrap = $state<boolean>();
  let copied = $state("");
  let clicks = $state(0);
</script>

<FileTabs files={["a.ts", "b.ts"]} bind:active />
<WrapToggle bind:wrap onclick={() => clicks++} />
<CopyButton
  code="const a = 1;"
  absolute={false}
  copy={(text) => {
    copied = text;
  }}
  onclick={() => clicks++}
/>

<p data-testid="active">{active}</p>
<p data-testid="wrap">{String(wrap)}</p>
<p data-testid="copied">{copied}</p>
<p data-testid="clicks">{clicks}</p>
