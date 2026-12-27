<script>
  import { untrack } from "svelte";
  import { registerAll } from "./engine.js";
  import LangTag from "./LangTag.svelte";
  // Static import keeps detection synchronous (SSR-safe).
  import allLanguages from "./languages/all.js";
  import { registry } from "./registry.js";

  /** @type {import("./HighlightAutoSync.svelte.d.ts").HighlightAutoSyncProps} */
  const {
    code,
    languageNames,
    langtag = false,
    wrap = false,
    onhighlight,
    children,
    ...rest
  } = $props();

  // Not registry.get(name): alias collisions (ini aliasing toml) would skip the real grammar.
  for (const language of allLanguages) registerAll(registry, language);

  const result = $derived(
    registry.highlightAuto(String(code ?? ""), languageNames),
  );
  const highlighted = $derived(result.value);
  const languageName = $derived(result.language ?? "");
  const events = $derived(result.events);

  $effect(() => {
    const { secondBest } = result;
    const detail = { highlighted, language: languageName, events, secondBest };
    untrack(() => onhighlight?.(detail));
  });
</script>

{#if children}
  {@render children({ highlighted, langtag, wrap, languageName, events })}
{:else}
  <LangTag {...rest} {languageName} {langtag} {wrap} {highlighted} {code} />
{/if}
