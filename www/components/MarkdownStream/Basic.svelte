<script>
  import {
    createFenceAwareAppender,
    fenceSample,
    simulateStream,
  } from "@components/HighlightStream/stream-demo.js";
  import { THEME_MODULE_NAME } from "@www/constants";
  import { Button } from "carbon-components-svelte";
  import { onDestroy, onMount } from "svelte";
  import { HighlightStream, MarkdownStream } from "svelte-highlight";

  let text = "";
  let done = false;
  let stop = () => {};

  function run() {
    stop();
    text = "";
    done = false;
    const appendChunk = createFenceAwareAppender((chunk) => (text += chunk));
    stop = simulateStream(fenceSample, {
      onChunk: appendChunk,
      onDone: () => {
        appendChunk.flush();
        done = true;
      },
    });
  }

  onMount(run);
  onDestroy(() => stop());
</script>

<MarkdownStream {text} {done}>
  {#snippet fence({ segment, language })}
    {#if segment.code}
      <HighlightStream
        code={segment.code}
        {language}
        done={done || !segment.open}
        caret={!done && segment.open}
        autoScroll
        class={THEME_MODULE_NAME}
      />
    {/if}
  {/snippet}
</MarkdownStream>

<Button size="small" kind="tertiary" style="margin-top: 0.75rem" on:click={run}>
  Replay
</Button>
