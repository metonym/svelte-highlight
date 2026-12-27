<script>
  import "svelte-highlight/styles/atom-one-dark.css";
  import HighlightAutoSync from "svelte-highlight/HighlightAutoSync.svelte";

  const code = "@media (max-width: 600px) {\n  body { background: #000; }\n}";
</script>

<HighlightAutoSync {code} langtag />
