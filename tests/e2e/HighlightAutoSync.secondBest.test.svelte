<script lang="ts">
  import HighlightAutoSync from "svelte-highlight/HighlightAutoSync.svelte";
  import { registry } from "svelte-highlight/registry";

  const code = "const add = (a, b) => a + b;";
  const languageNames = ["javascript", "typescript"];

  let dispatchLanguage = "";
  let dispatchSecondBestJson = "";
</script>

<HighlightAutoSync
  {code}
  {languageNames}
  onhighlight={(e) => {
    dispatchLanguage = e.language;
    dispatchSecondBestJson = JSON.stringify(e.secondBest) ?? "";
  }}
/>

<p data-testid="expected-second-best">
  {dispatchLanguage
    ? JSON.stringify(registry.highlightAuto(code, languageNames).secondBest)
    : ""}
</p>
<p data-testid="dispatch-second-best">{dispatchSecondBestJson}</p>
