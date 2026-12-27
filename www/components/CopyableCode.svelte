<script>
  import { THEME_MODULE_NAME } from "@www/constants";
  import Highlight, { CopyButton } from "svelte-highlight";

  export let code = "";
  /** @type {import("svelte-highlight/languages").LanguageType<string>} */
  export let language;
</script>

<div style="position: relative">
  <Highlight {language} {code} class={THEME_MODULE_NAME} {...$$restProps} />
  <CopyButton {code} />
</div>
