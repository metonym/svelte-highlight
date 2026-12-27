<script>
  import { untrack } from "svelte";
  import { createFenceSplitter } from "./fence.js";
  import HighlightStream from "./HighlightStream.svelte";
  import plaintext from "./languages/plaintext.js";
  import { loadLanguage } from "./load-language.js";

  /** @type {import("./MarkdownStream.svelte.d.ts").MarkdownStreamProps} */
  const {
    text = "",
    done = false,
    resolveLanguage = defaultResolveLanguage,
    caret = true,
    autoScroll = true,
    doneText = "Code finished streaming",
    onfence,
    ondone,
    prose,
    fence,
    ...rest
  } = $props();

  /**
   * @param {string | undefined} lang
   * @returns {Promise<import("./languages").LanguageType<string> | undefined>}
   */
  async function defaultResolveLanguage(lang) {
    if (!lang) return undefined;
    try {
      return await loadLanguage(
        /** @type {import("./languages").LanguageName} */ (lang),
      );
    } catch {
      return undefined;
    }
  }

  const splitter = createFenceSplitter();
  let previousText = "";

  const segments = $derived.by(() => {
    if (text.startsWith(previousText)) {
      splitter.append(text.slice(previousText.length));
    } else {
      splitter.set(text);
    }
    previousText = text;
    return splitter.segments();
  });

  /** @type {Record<string, import("./languages").LanguageType<string>>} */
  let languages = $state.raw({});
  /** @type {Set<string>} */
  const requested = new Set();

  /** @param {string | undefined} lang */
  function cacheKey(lang) {
    return lang === undefined ? "\0" : lang;
  }

  /** @param {import("./fence.d.ts").FenceSegment} segment */
  function requestLanguage(segment) {
    const key = cacheKey(segment.lang);
    if (requested.has(key)) return;
    requested.add(key);
    /** @param {import("./languages").LanguageType<string> | undefined} language */
    const store = (language) => {
      languages = { ...languages, [key]: language ?? plaintext };
    };
    try {
      const resolved = resolveLanguage(segment.lang, segment);
      if (resolved && "then" in resolved) {
        resolved.then(store, () => store(undefined));
      } else {
        // In this render, so the server renders the fence highlighted.
        store(resolved);
      }
    } catch {
      store(undefined);
    }
  }

  function requestLanguages() {
    const list = segments;
    untrack(() => {
      for (const segment of list) {
        if (segment.kind === "fence") requestLanguage(segment);
      }
    });
  }

  // The direct call is for the server, which doesn't run effects.
  requestLanguages();
  $effect.pre(requestLanguages);

  // Fence ids already passed to `onfence`.
  /** @type {Set<number>} */
  const seenFenceIds = new Set();

  $effect(() => {
    for (const segment of segments) {
      if (segment.kind !== "fence" || seenFenceIds.has(segment.id)) continue;
      seenFenceIds.add(segment.id);
      untrack(() => onfence?.({ id: segment.id, lang: segment.lang }));
    }
  });

  // Derived, so `done={a || b}` counts as a change only when its value does.
  const finished = $derived(done);
  $effect(() => {
    if (finished) untrack(() => ondone?.());
  });

  // Only the trailing segment can be an open fence.
  const lastOpenFenceId = $derived.by(() => {
    const last = segments.at(-1);
    return last?.kind === "fence" && last.open ? last.id : undefined;
  });

  const lastFenceId = $derived(
    segments.findLast((segment) => segment.kind === "fence")?.id,
  );
</script>

<div class="shl-md" aria-busy={!done} {...rest}>
  {#each segments as segment (segment.id)}
    {#if segment.kind === "text"}
      {#if prose}
        {@render prose({ segment })}
      {:else}
        <div class="shl-md-text">{segment.text}</div>
      {/if}
    {:else}
      {@const language = languages[cacheKey(segment.lang)] ?? plaintext}
      {#if fence}
        {@render fence({ segment, language })}
      {:else}
        <HighlightStream
          code={segment.code}
          {language}
          done={done || !segment.open}
          caret={caret && segment.id === lastOpenFenceId}
          {autoScroll}
          label={segment.lang ? `${segment.lang} code` : undefined}
          doneText={segment.id === lastFenceId ? doneText : ""}
        />
      {/if}
    {/if}
  {/each}
</div>

<style>
  .shl-md {
    display: flex;
    flex-direction: column;
    gap: var(--md-gap, 1em);
  }

  .shl-md-text {
    white-space: var(--md-text-white-space, pre-wrap);
  }
</style>
