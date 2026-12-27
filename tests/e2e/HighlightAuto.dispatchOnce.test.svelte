<script lang="ts">
  import { HighlightAuto } from "svelte-highlight";

  const code = "const add = (a, b) => a + b;";

  let langtag = false;
  let dispatchCount = 0;
  let language = "";
</script>

<button type="button" on:click={() => (langtag = !langtag)}>
  Toggle langtag
</button>

<HighlightAuto
  {langtag}
  {code}
  languageNames={["javascript", "typescript"]}
  onhighlight={(e) => {
    dispatchCount++;
    language = e.language;
  }}
/>

<p data-testid="dispatch-count">{dispatchCount}</p>
<p data-testid="language">{language}</p>
