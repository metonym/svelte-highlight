<script>
  import { THEME_MODULE_NAME, THEME_NAME } from "@www/constants";

  export let snippet = "<CopyButton {code} />";

  import { Highlight, CopyButton } from "svelte-highlight";
  import svelte from "svelte-highlight/languages/svelte";

  const code = `<script>
  import Highlight, { CopyButton } from "svelte-highlight";
  import typescript from "svelte-highlight/languages/typescript";
  import ${THEME_MODULE_NAME} from "svelte-highlight/styles/${THEME_NAME}";

  const code = "const add = (a: number, b: number) => a + b";
<\/script>

<svelte:head>
  {@html ${THEME_MODULE_NAME}}
</svelte:head>

<div style="position: relative">
  <Highlight language={typescript} {code} />
  ${snippet}
</div>`;
</script>

<div style="position: relative">
  <Highlight language={svelte} {code} class={THEME_MODULE_NAME} />
  <CopyButton {code} {...$$restProps} />
</div>
