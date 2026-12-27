<script module>
  let instanceCount = 0;
  function nextInstanceId() {
    return ++instanceCount;
  }

  /**
   * The painter loads on first paint, so `"dom"`-only pages don't bundle
   * it. One load serves every instance.
   * @type {Promise<typeof import("./highlight-painter.js")> | undefined}
   */
  let painterLoad;

  /** @type {typeof import("./highlight-painter.js") | undefined} */
  let painterModule;

  function loadPainter() {
    // A static specifier, so bundlers split the module into its own chunk.
    painterLoad ??= import("./highlight-painter.js").then(
      (module) => (painterModule = module),
      (error) => {
        painterLoad = undefined;
        throw error;
      },
    );
    return painterLoad;
  }
</script>

<script>
  import { onMount, untrack } from "svelte";
  import { resolveEngine } from "./css-highlights.js";
  import LangTag from "./LangTag.svelte";
  import { ensureRegistered, registry } from "./registry.js";

  /** @type {import("./Highlight.svelte.d.ts").HighlightProps} */
  const {
    language,
    code,
    langtag = false,
    wrap = false,
    engine = "dom",
    theme,
    onhighlight,
    children,
    ...rest
  } = $props();

  // Distinct from HighlightEditable's numeric ids, so names never clash.
  const highlightPrefix = `hljs-highlight-${nextInstanceId()}`;

  const result = $derived.by(() => {
    ensureRegistered(language);
    return registry.highlight(String(code ?? ""), { language: language.name });
  });

  $effect(() => {
    const { value: highlighted, events } = result;
    untrack(() => onhighlight?.({ highlighted, events }));
  });

  /** @type {HTMLElement | undefined} */
  let codeElement = $state.raw();

  let mounted = $state(false);

  /** The painter module, once loaded. */
  let painterApi = $state.raw(painterModule);

  // Wait for mount, so hydration sees the same markup as SSR.
  const wantsPainting = $derived(
    mounted && resolveEngine(engine) === "css-highlights",
  );

  $effect(() => {
    if (!wantsPainting || painterApi) return;
    let stale = false;
    loadPainter().then(
      (module) => {
        if (!stale) painterApi = module;
      },
      () => {
        // Keep the "dom" markup.
      },
    );
    return () => {
      stale = true;
    };
  });

  // When painting, LangTag gets an empty `highlighted` and renders `code` as
  // plain text. Until the painter loads, keep the "dom" markup, so the code
  // never shows as plain text without colors.
  const painter = $derived(
    wantsPainting
      ? painterApi?.createHighlightPainter(highlightPrefix, outsideColor)
      : undefined,
  );
  const cssHighlightStyle = $derived(
    painter ? painter.update(result.events, theme) : "",
  );

  /** The color the `<pre>` inherits, for themes that use `currentColor`. */
  function outsideColor() {
    const outside = untrack(() => codeElement)?.closest("pre")?.parentElement;
    return outside ? getComputedStyle(outside).color : null;
  }

  $effect(() => {
    const current = painter;
    return () => current?.clear();
  });

  $effect(() => {
    // `paint` uses the runs that `update` computes along with the style.
    void cssHighlightStyle;
    void result;
    painter?.paint(codeElement);
  });

  // Last, so the effects above run again once the DOM has plain text. An
  // effect declared after this would paint the markup about to be replaced.
  onMount(() => {
    mounted = true;
  });

  /**
   * The engine on screen. `"css-highlights"` once it paints. `"dom"`
   * before mount, where `CSS.highlights` is missing, until the color
   * resolver loads, for good if that load fails, and with a custom
   * `children` snippet.
   */
  export function resolvedEngine() {
    return painter && codeElement ? "css-highlights" : "dom";
  }
</script>

<svelte:head
  >{#if cssHighlightStyle}
    {@html cssHighlightStyle}
  {/if}</svelte:head
>

{#if children}
  {@render children({
    highlighted: result.value,
    langtag,
    wrap,
    languageName: language.name,
    events: result.events,
  })}
{:else}
  <LangTag
    {...rest}
    languageName={language.name}
    {langtag}
    {wrap}
    highlighted={painter ? "" : result.value}
    {code}
    bind:codeElement
  />
{/if}
