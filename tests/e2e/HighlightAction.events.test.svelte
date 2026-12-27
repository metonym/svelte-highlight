<script lang="ts">
  import { highlight } from "svelte-highlight";
  import typescript from "svelte-highlight/languages/typescript";
  import { broken } from "./broken-grammar.js";

  let language: any = typescript;
  let lastEvent = "";
</script>

<button type="button" on:click={() => (language = broken)}>Break</button>
<pre><code
    use:highlight={{ language, code: "const add = (a, b) => a + b;" }}
    on:highlighted={() => (lastEvent = "highlighted")}
    on:error={() => (lastEvent = "error")}></code></pre>
<p data-testid="last-event">{lastEvent}</p>
