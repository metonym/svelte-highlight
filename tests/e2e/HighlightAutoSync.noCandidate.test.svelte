<script lang="ts">
  import HighlightAutoSync from "svelte-highlight/HighlightAutoSync.svelte";

  const code = "some plain text with no recognizable grammar";

  let dispatchCount = 0;
  let languageJson = "";
</script>

<HighlightAutoSync
  {code}
  languageNames={["not-a-registered-language"]}
  onhighlight={(e) => {
    dispatchCount++;
    languageJson = JSON.stringify(e.language);
  }}
/>

<p data-testid="dispatch-count">{dispatchCount}</p>
<p data-testid="language">{languageJson}</p>
