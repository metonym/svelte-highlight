<script lang="ts">
  import HighlightAutoSync from "svelte-highlight/HighlightAutoSync.svelte";
  import atomOneDark from "svelte-highlight/styles/atom-one-dark";

  export let code = "body { background: #000; }";
</script>

<svelte:head>{@html atomOneDark}</svelte:head>

<HighlightAutoSync {code} langtag {...$$restProps} />
