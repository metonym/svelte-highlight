<script>
  import { THEME_MODULE_NAME, THEME_NAME } from "@www/constants";

  import { Highlight, LineNumbers } from "svelte-highlight";
  import svelte from "svelte-highlight/languages/svelte";

  const code = `<script>
  import Highlight, { LineNumbers } from "svelte-highlight";
  import svelte from "svelte-highlight/languages/svelte";
  import ${THEME_MODULE_NAME} from "svelte-highlight/styles/${THEME_NAME}";

  const code = "const add = (a: number, b: number) => a + b";
<\/script>

<svelte:head>
  {@html ${THEME_MODULE_NAME}}
</svelte:head>

<Highlight language={svelte} {code} langtag>
  {#snippet children({ highlighted, langtag, languageName })}
    <LineNumbers {highlighted} {langtag} {languageName} />
  {/snippet}
</Highlight>`;
</script>

<Highlight language={svelte} {code} langtag>
  {#snippet children({ highlighted, langtag, languageName })}
    <LineNumbers
      class={THEME_MODULE_NAME}
      {highlighted}
      {langtag}
      {languageName}
    />
  {/snippet}
</Highlight>
