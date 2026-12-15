<script>
  import { previewThemes } from "@www/preview/preview-themes";
  import { Column, Row } from "carbon-components-svelte";
  import { CopyButton, Highlight } from "svelte-highlight";

  /** @type {import("svelte-highlight").LanguageType<string>} */
  export let lang;

  /** @type {import("@www/preview/snippet-loaders").PreviewSnippet[]} */
  export let snippets;
</script>

{#each snippets as snippet, index}
  <Row class="mb-9">
    <Column xlg={12}>
      <h3>{index + 1}. {snippet.title}</h3>
      {#if snippet.description}
        <div class="label-01 mb-3">{snippet.description}</div>
      {/if}
    </Column>
    {#each previewThemes as theme}
      <Column xlg={10} lg={10} md={12} class="mb-5">
        <div class="label-01 mb-3">{theme.name}</div>
        <div style="position: relative">
          <Highlight
            class={theme.moduleName}
            language={lang}
            code={snippet.code}
            langtag
          />
          <CopyButton code={snippet.code} />
        </div>
      </Column>
    {/each}
  </Row>
{/each}
