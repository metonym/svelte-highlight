<script>
  import Basic from "./Basic.svelte";

  const snippet = `<LineNumbers
    {highlighted}
    lineStates={{ 16: "highlighted" }}
    --highlighted-background="rgba(150, 203, 254, 0.2)"
  />`;
</script>

<Basic
  {snippet}
  lineStates={{ 16: "highlighted" }}
  --highlighted-background="rgba(150, 203, 254, 0.2)"
/>
