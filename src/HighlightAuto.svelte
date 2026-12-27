<script>
  import { onMount, untrack } from "svelte";
  import { highlightAutoIfLoaded, highlightAutoLazy } from "./auto-detect.js";
  import { escapeHtml, TEXT } from "./engine.js";
  import LangTag from "./LangTag.svelte";

  /** @type {import("./HighlightAuto.svelte.d.ts").HighlightAutoProps} */
  const {
    code,
    languageNames,
    langtag = false,
    wrap = false,
    onhighlight,
    children,
    ...rest
  } = $props();

  const source = $derived(String(code ?? ""));

  /**
   * The detection result, or `undefined` while plain text shows.
   * @type {import("./engine.d.ts").HighlightResult | undefined}
   */
  let result = $state.raw();

  // Server and first client render both show plain text, so hydration
  // matches. Detection starts after mount.
  let mounted = $state(false);
  onMount(() => {
    mounted = true;
  });

  // Before the DOM updates, so new `code` never shows an old result.
  $effect.pre(() => {
    if (!mounted) return;
    const options = { languageNames };
    const ready = highlightAutoIfLoaded(source, options);
    result = ready;
    if (ready) return;
    // A slow load for older `code` can't overwrite the result for newer.
    let stale = false;
    highlightAutoLazy(source, options).then((detected) => {
      if (!stale) result = detected;
    });
    return () => {
      stale = true;
    };
  });

  const highlighted = $derived(result ? result.value : escapeHtml(source));
  const languageName = $derived(result?.language ?? "");
  /** @type {import("./engine.d.ts").ScopeEvent[]} */
  const events = $derived(result ? result.events : [{ t: TEXT, v: source }]);

  $effect(() => {
    if (!result) return;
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
