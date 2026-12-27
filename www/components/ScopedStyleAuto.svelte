<script>
  export let name = "";
  export let moduleName = "";

  import Highlight from "svelte-highlight";
  import svelte from "svelte-highlight/languages/svelte";

  $: code = `<script>
  import { HighlightAuto } from "svelte-highlight";
  import ${moduleName} from "svelte-highlight/styles/${name}";

  const code = ".body { padding: 0; margin: 0; }";
<\/script>

<svelte:head>
  {@html ${moduleName}}
</svelte:head>

<HighlightAuto {code} />`;
</script>

<Highlight language={svelte} class={moduleName} {code} />
