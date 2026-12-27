<script>
  import { Highlight } from "svelte-highlight";
  import svelte from "svelte-highlight/languages/svelte";
  import atomOneDark from "svelte-highlight/styles/atom-one-dark";

  const code = "<button on:click={() => { console.log(0); }}>Click me</button>";
</script>

<svelte:head>{@html atomOneDark}</svelte:head>

<Highlight language={svelte} {code} />
