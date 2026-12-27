<script lang="ts">
  import HighlightAutoSync from "svelte-highlight/HighlightAutoSync.svelte";
  import { registry } from "svelte-highlight/registry";

  const code = "const add = (a, b) => a + b;";

  let dispatchEventsJson = "";
  let dispatchLanguage = "";
</script>

<HighlightAutoSync
  {code}
  languageNames={["javascript", "typescript"]}
  onhighlight={(e) => {
    dispatchEventsJson = JSON.stringify(e.events);
    dispatchLanguage = e.language;
  }}
>
  {#snippet children({ events })}
    <p data-testid="slot-events">{JSON.stringify(events)}</p>
  {/snippet}
</HighlightAutoSync>

<p data-testid="expected-events">
  {dispatchLanguage
    ? JSON.stringify(
        registry.highlight(code, { language: dispatchLanguage }).events,
      )
    : ""}
</p>
<p data-testid="dispatch-events">{dispatchEventsJson}</p>
