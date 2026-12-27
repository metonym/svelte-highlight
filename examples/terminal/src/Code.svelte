<script>
  import HighlightTokens from "svelte-highlight/HighlightTokens.svelte";

  let { code, language, theme } = $props();
</script>

<HighlightTokens {code} {language} {theme}>
  {#snippet line(tokens, index)}
    <line>
      <text fg="#6e7681">{`${String(index + 1).padStart(4)}  `}</text>
      {#each tokens as token}
        <text
          fg={token.color}
          bg={token.background}
          bold={token.bold}
          italic={token.italic}
          underline={token.underline}>{token.text}</text
        >
      {/each}
    </line>
  {/snippet}
</HighlightTokens>
