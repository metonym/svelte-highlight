<script lang="ts">
  import Highlight from "svelte-highlight";
  import typescript from "svelte-highlight/languages/typescript";
  import { ensureRegistered, registry } from "svelte-highlight/registry";

  const code = "const add = (a: number, b: number) => a + b;";

  ensureRegistered(typescript);
  const expectedEventsJson = JSON.stringify(
    registry.highlight(code, { language: "typescript" }).events,
  );

  let dispatchEventsJson = "";
</script>

<Highlight
  language={typescript}
  {code}
  onhighlight={(e) => (dispatchEventsJson = JSON.stringify(e.events))}
>
  {#snippet children({ events })}
    <p data-testid="slot-events">{JSON.stringify(events)}</p>
  {/snippet}
</Highlight>

<p data-testid="expected-events">{expectedEventsJson}</p>
<p data-testid="dispatch-events">{dispatchEventsJson}</p>
