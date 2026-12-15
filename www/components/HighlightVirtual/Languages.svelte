<script>
  import { THEME_MODULE_NAME } from "@www/constants";
  import { Column, Row } from "carbon-components-svelte";
  import { onMount } from "svelte";
  import { HighlightVirtual } from "svelte-highlight";
  import css from "svelte-highlight/languages/css";
  import markdown from "svelte-highlight/languages/markdown";
  import { generateCss, generateMarkdown } from "./generate-large-code.js";

  // Built in the browser: prerendered, the full text would ship as HTML.
  const languages = [
    { name: "Markdown", language: markdown },
    { name: "CSS", language: css },
  ];
  /** @type {string[]} */
  let codes = ["", ""];
  onMount(() => {
    codes = [generateMarkdown(3_000), generateCss(8_000)];
  });
</script>

<Row>
  {#each languages as { name, language }, i}
    <Column xlg={8} lg={8} md={12} class="mb-5">
      <div class="label-01 mb-3">
        {name}
        -- {codes[i].split("\n").length.toLocaleString()} lines
      </div>
      <HighlightVirtual
        {language}
        code={codes[i]}
        class={THEME_MODULE_NAME}
        style="height: 260px"
      />
    </Column>
  {/each}
</Row>
