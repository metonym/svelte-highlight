<script>
  import { THEME_MODULE_NAME } from "@www/constants";
  import { Button } from "carbon-components-svelte";
  import { onDestroy, onMount } from "svelte";
  import { HighlightStream, loadLanguage } from "svelte-highlight";
  import { createFenceSplitter } from "svelte-highlight/fence";
  import { fenceSample, simulateStream } from "./stream-demo.js";

  const splitter = createFenceSplitter();
  let segments = splitter.segments();
  let stop = () => {};

  function run() {
    stop();
    splitter.reset();
    segments = splitter.segments();
    stop = simulateStream(fenceSample, {
      onChunk: (chunk) => {
        splitter.append(chunk);
        segments = splitter.segments();
      },
    });
  }

  onMount(run);
  onDestroy(() => stop());
</script>

{#each segments as segment (segment.id)}
  {#if segment.kind === "text"}
    <p style="white-space: pre-wrap">{segment.text}</p>
  {:else}
    {#await loadLanguage(segment.lang ?? "plaintext") then grammar}
      <HighlightStream
        language={grammar}
        code={segment.code}
        done={!segment.open}
        class={THEME_MODULE_NAME}
      />
    {/await}
  {/if}
{/each}

<Button size="small" kind="tertiary" style="margin-top: 0.75rem" on:click={run}>
  Replay
</Button>
