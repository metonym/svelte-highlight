<script lang="ts">
  import { CopyButton, stripPrompts } from "svelte-highlight";

  const code = "$ npm i\nadded 1 package";

  let detail = "";

  function onCopy(copied: { code: string }) {
    detail = copied.code;
  }
</script>

<div style="position: relative">
  <CopyButton {code} transform={stripPrompts} timeout={1000} oncopy={onCopy} />
</div>

<output data-testid="detail">{detail}</output>
