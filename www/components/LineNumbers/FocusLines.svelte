<script>
  import Basic from "./Basic.svelte";

  const snippet = `<LineNumbers
    {highlighted}
    lineStates={{ 0: "highlighted", 2: "highlighted", 3: "highlighted" }}
    --unhighlighted-opacity="0.4"
  />`;
</script>

<Basic
  {snippet}
  lineStates={{ 0: "highlighted", 2: "highlighted", 3: "highlighted" }}
  --unhighlighted-opacity="0.4"
/>
