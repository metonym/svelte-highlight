<script>
  import { highlight } from "svelte-highlight";
  import { broken } from "./broken-grammar.js";

  const source = "const s = 1;";
</script>

<pre><code use:highlight={{ language: broken, code: source }}></code></pre>
