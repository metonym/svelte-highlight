<script>
  export let name = "";
  export let moduleName = "";
  export let useInjectedStyles = true;
  export let useCdnImport = false;

  import Highlight from "svelte-highlight";
  import svelte from "svelte-highlight/languages/svelte";

  $: importStyles = useInjectedStyles
    ? `import ${moduleName} from "svelte-highlight/styles/${name}";`
    : `import "svelte-highlight/styles/${name}.css";`;
  $: code = `<script>
  import Highlight from "svelte-highlight";
  import typescript from "svelte-highlight/languages/typescript";
  ${!useInjectedStyles && useCdnImport ? "" : `${importStyles}\n`}
  const code = "const add = (a: number, b: number) => a + b;";
<\/script>
  ${
    useInjectedStyles || useCdnImport
      ? `
<svelte:head>
  ${
    useInjectedStyles
      ? `{@html ${moduleName}}`
      : `<link
    rel="stylesheet"
    href="https://unpkg.com/svelte-highlight/styles/${name}.css"
  />`
  }
</svelte:head>
  `
      : "\n"
  }
<Highlight language={typescript} {code} />`;
</script>

<Highlight language={svelte} class={moduleName} {code} />
