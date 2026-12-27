<script lang="ts">
  import HighlightAutoSync from "svelte-highlight/HighlightAutoSync.svelte";

  let dispatchCount = 0;
  let highlightedJson = "";
  let eventsJson = "";
</script>

<HighlightAutoSync
  code=""
  onhighlight={(e) => {
    dispatchCount++;
    highlightedJson = JSON.stringify(e.highlighted);
    eventsJson = JSON.stringify(e.events);
  }}
/>

<p data-testid="dispatch-count">{dispatchCount}</p>
<p data-testid="highlighted">{highlightedJson}</p>
<p data-testid="events">{eventsJson}</p>
