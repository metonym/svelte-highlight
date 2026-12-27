<script lang="ts">
  import Highlight from "svelte-highlight";
  import typescript from "svelte-highlight/languages/typescript";

  let dispatchCount = 0;
  let highlightedJson = "";
  let eventsJson = "";
</script>

<Highlight
  language={typescript}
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
