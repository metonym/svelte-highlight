<script lang="ts">
  import HighlightAutoSync from "svelte-highlight/HighlightAutoSync.svelte";

  const code = "const add = (a, b) => a + b;";

  let langtag = false;
  let dispatchCount = 0;
</script>

<button type="button" on:click={() => (langtag = !langtag)}>
  Toggle langtag
</button>

<HighlightAutoSync
  {langtag}
  {code}
  languageNames={["javascript", "typescript"]}
  onhighlight={() => dispatchCount++}
/>

<p data-testid="dispatch-count">{dispatchCount}</p>
