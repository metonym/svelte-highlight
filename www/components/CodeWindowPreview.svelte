<script>
  import { THEME_MODULE_NAME } from "@www/constants";
  import Highlight, {
    CodeWindow,
    FileTabs,
    HighlightStyle,
  } from "svelte-highlight";
  import svelte from "svelte-highlight/languages/svelte";
  import bash from "svelte-highlight/languages/bash";
  import javascript from "svelte-highlight/languages/javascript";
  import json from "svelte-highlight/languages/json";
  import typescript from "svelte-highlight/languages/typescript";
  import atomOneDark from "svelte-highlight/styles/atom-one-dark";
  import githubDark from "svelte-highlight/styles/github-dark";
  import nord from "svelte-highlight/styles/nord";

  const jsonCode = `{
  "name": "svelte-highlight",
  "version": "7.12.0",
  "type": "module"
}`;

  const bashCode = `$ npm install svelte-highlight

added 1 package in 1.2s
$ npm run build`;

  const tsCode = "const add = (a: number, b: number) => a + b;";

  const titlebarSources = {
    "App.svelte": { language: typescript, code: tsCode },
    "index.js": {
      language: javascript,
      code: "export default add;",
    },
  };

  const titlebarFiles = Object.keys(titlebarSources);
  let titlebarActive = titlebarFiles[0];

  const snippet = `<script>
  import Highlight, { CodeWindow } from "svelte-highlight";
  import json from "svelte-highlight/languages/json";
  import atomOneDark from "svelte-highlight/styles/atom-one-dark";

  const code = '{ "name": "svelte-highlight" }';
<\/script>

<svelte:head>
  {@html atomOneDark}
<\/svelte:head>

<CodeWindow variant="macos" title="package.json">
  <Highlight language={json} {code} />
</CodeWindow>`;

  const customSnippet = `<CodeWindow
  variant="macos"
  title="example.ts"
  --window-radius="12px"
  --window-background="#0d1117"
  --titlebar-background="#161b22"
  --titlebar-color="#8b949e"
>
  <Highlight language={typescript} {code} />
</CodeWindow>`;

  // Each example gets its own theme (distinct scope class per HighlightStyle).
  const examples = [
    {
      variant: "macos",
      title: "package.json",
      language: json,
      code: jsonCode,
      theme: atomOneDark,
    },
    {
      variant: "terminal",
      title: "bash",
      language: bash,
      code: bashCode,
      theme: nord,
    },
    {
      variant: "plain",
      title: "example.ts",
      language: typescript,
      code: tsCode,
      theme: githubDark,
    },
  ];
</script>

<div class="mb-5">
  <Highlight language={svelte} code={snippet} class={THEME_MODULE_NAME} />
</div>

<p class="mb-5">
  Switch the <code class="code">variant</code> prop between
  <code class="code">"macos"</code>, <code class="code">"terminal"</code>, and
  <code class="code">"plain"</code>. Each block below also pairs it with a
  different language and theme:
</p>

{#each examples as { variant, title, language, code, theme }}
  <div class="mb-5">
    <HighlightStyle {theme}>
      <CodeWindow {variant} {title}>
        <Highlight {language} {code} />
      </CodeWindow>
    </HighlightStyle>
  </div>
{/each}

<p class="mb-5">
  The title bar is a three-column flex row, so a long title stays centered
  without overlapping the traffic-light dots even in a narrow window:
</p>

<div class="mb-5" style="max-width: 220px">
  <HighlightStyle theme={atomOneDark}>
    <CodeWindow variant="macos" title="a-very-long-component-name.svelte">
      <Highlight language={typescript} code={tsCode} />
    </CodeWindow>
  </HighlightStyle>
</div>

<p class="mb-5">
  Every part of the chrome is themable with style props. The window is square by
  default; give it rounded corners with
  <code class="code">--window-radius</code>
  and recolor the body and title bar:
</p>

<div class="mb-5">
  <Highlight language={svelte} code={customSnippet} class={THEME_MODULE_NAME} />
</div>

<HighlightStyle theme={githubDark}>
  <CodeWindow
    variant="macos"
    title="example.ts"
    --window-radius="12px"
    --window-background="#0d1117"
    --titlebar-background="#161b22"
    --titlebar-color="#8b949e"
  >
    <Highlight language={typescript} code={tsCode} />
  </CodeWindow>
</HighlightStyle>

<p class="mb-5 mt-5">
  Fill the <code class="code">titlebar</code> snippet to add custom toolbar
  content, like a <code class="code">FileTabs</code> strip, to the mirrored trailing
  region of the title bar:
</p>

<div class="mb-5">
  <HighlightStyle theme={atomOneDark}>
    <CodeWindow variant="macos">
      {#snippet titlebar()}
        <FileTabs files={titlebarFiles} bind:active={titlebarActive} />
      {/snippet}
      <Highlight
        language={titlebarSources[titlebarActive].language}
        code={titlebarSources[titlebarActive].code}
      />
    </CodeWindow>
  </HighlightStyle>
</div>
