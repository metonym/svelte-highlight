<script>
  import Highlight, { HighlightStream } from "svelte-highlight";
  import javascript from "svelte-highlight/languages/javascript";
  import atomOneDark from "svelte-highlight/styles/atom-one-dark";

  const LINES = ["const a = 1;\n", "const b = 2;\n", "const c = 3;\n"];

  let code = "";
  let sent = 0;
  let highlighted = "";
  let referenceHighlighted = "";

  function appendLine() {
    code += LINES[sent++];
  }

  // Simulates an LLM "regenerate the last paragraph": edits a line that
  // isn't at the current end, not just appends - the non-append path that
  // forces HighlightStream to patch the session with `replace()` instead of
  // restarting it.
  function regenerateEarlierLine() {
    code = code.replace("const b = 2;", "const b = 222;");
  }
</script>

<svelte:head>{@html atomOneDark}</svelte:head>

<button type="button" data-testid="append" on:click={appendLine}>Append</button>
<button type="button" data-testid="regenerate" on:click={regenerateEarlierLine}>
  Regenerate earlier line
</button>

<HighlightStream
  language={javascript}
  {code}
  data-testid="stream"
  onhighlight={(e) => {
    highlighted = e.highlighted;
  }}
/>

<pre data-testid="highlighted-snapshot" style="display:none">{highlighted}</pre>
<pre
  data-testid="reference-highlighted-snapshot"
  style="display:none">{referenceHighlighted}</pre>

<Highlight
  language={javascript}
  {code}
  data-testid="reference"
  onhighlight={(e) => {
    referenceHighlighted = e.highlighted;
  }}
/>
