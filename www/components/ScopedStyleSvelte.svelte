<script>
  export let name = "";
  export let moduleName = "";

  import Highlight from "svelte-highlight";
  import svelte from "svelte-highlight/languages/svelte";

  $: code = `<script>
  import Highlight from "svelte-highlight";
  import svelte from "svelte-highlight/languages/svelte";
  import ${moduleName} from "svelte-highlight/styles/${name}";

  const code = \`<script>
  let count = $state(0);
  let doubled = $derived(count * 2);
<\/script>

<button on:click={() => count++}>{doubled} (store: {$externalCount})</button>\`;
<\/script>

<svelte:head>
  {@html ${moduleName}}
</svelte:head>

<Highlight language={svelte} {code} />`;
</script>

<Highlight language={svelte} class={moduleName} {code} />
