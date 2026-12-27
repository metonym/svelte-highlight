<script>
  import HighlightStream from "../src/HighlightStream.svelte";
  import MarkdownStream from "../src/MarkdownStream.svelte";

  const { onfencehighlight, ...props } = $props();
</script>

<MarkdownStream {...props}>
  {#snippet fence({ segment, language })}
    <HighlightStream
      code={segment.code}
      {language}
      done={!segment.open}
      onhighlight={() => onfencehighlight(segment.id)}
    />
  {/snippet}
</MarkdownStream>
