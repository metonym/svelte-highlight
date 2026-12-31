<script>
  import { onMount, untrack } from "svelte";
  import DiffMinimap from "./DiffMinimap.svelte";
  import DiffView from "./DiffView.svelte";
  import { createDiffController } from "./diff-controller.js";

  /** @type {import("./HighlightDiff.svelte.d.ts").HighlightDiffProps} */
  let {
    before = "",
    after = "",
    patch = null,
    language,
    view = $bindable(),
    context = 3,
    wordDiff = true,
    ignoreWhitespace = false,
    detectMoves = true,
    streaming = false,
    follow = true,
    review = false,
    wrap = false,
    virtualize = "auto",
    annotations = [],
    palette = "default",
    minimap = true,
    overscan = 10,
    tabSize = 4,
    onstats,
    onnavigate,
    onreview,
    class: className,
    style,
    ...rest
  } = $props();

  export const diff = createDiffController();

  function syncController() {
    const options = {
      language,
      view: view ?? "unified",
      context,
      wordDiff,
      ignoreWhitespace,
      detectMoves,
      annotations,
      tabSize,
    };
    const input = { before, after, patch, streaming };
    untrack(() => {
      diff.setOptions(options);
      if (input.patch) diff.setPatch(input.patch);
      else diff.update(input.before, input.after, input);
    });
  }

  // The direct call is for the server, which doesn't run effects.
  syncController();
  $effect.pre(syncController);

  // One value each, so `onstats` runs only when a count changes.
  const { additions, deletions, changes } = $derived($diff.stats());
  $effect(() => {
    const stats = { additions, deletions, changes };
    untrack(() => onstats?.(stats));
  });

  onMount(() => {
    const offs = [
      diff.on("options", (options) => (view = options.view)),
      diff.on("navigate", (detail) => onnavigate?.(detail)),
      diff.on("review", (detail) => onreview?.(detail)),
    ];
    return () => {
      for (const off of offs) off();
    };
  });
</script>

<div
  class={[
    "shl-diff-layout shl-diff-theme",
    className,
    { "shl-diff-colorblind": palette === "colorblind" },
  ]}
  {style}
>
  <DiffView
    {diff}
    {follow}
    {review}
    {wrap}
    {virtualize}
    {palette}
    {overscan}
    style="height: 100%; flex: 1;"
    {...rest}
  />
  {#if minimap && $diff.marks().length}
    <DiffMinimap {diff} style="margin-bottom: 10px;" />
  {/if}
</div>

<style>
  .shl-diff-layout {
    display: flex;
    height: 400px;
    min-width: 0;
  }
</style>
