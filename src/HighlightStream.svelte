<script>
  import { getContext, onMount, tick, untrack } from "svelte";
  import { CODE_REGION } from "./code-region.js";
  import { createStreamView } from "./stream.js";
  import { createStreamHighlighter } from "./stream-highlighter.js";
  import { createTokenizedDocument } from "./tokenized-document.js";
  import { watchLineHeight, windowRange } from "./virtual-window.js";

  /** @type {import("./HighlightStream.svelte.d.ts").HighlightStreamProps} */
  const {
    code: codeProp,
    language,
    done = false,
    caret = true,
    autoScroll = false,
    virtualize = false,
    overscan = 12,
    checkpointInterval = 100,
    doneText = "Code finished streaming",
    label,
    onhighlight,
    ondone,
    onwindowchange,
    onscroll,
    ...rest
  } = $props();

  const code = $derived(String(codeProp ?? ""));

  /** @type {import("./code-region.d.ts").CodeRegion | undefined} */
  const region = getContext(CODE_REGION);

  /** @type {HTMLElement | undefined} */
  let container = $state.raw();

  let mounted = $state(false);

  // Server and pre-mount markup only. After mount, `view` owns `<code>`.
  const firstHtml = $derived.by(() => {
    if (mounted || virtualize) return "";
    const highlighter = createStreamHighlighter();
    return (
      done
        ? highlighter.finish(code, language)
        : highlighter.update(code, language)
    ).highlighted;
  });

  /** @type {HTMLElement | undefined} */
  let codeElement = $state.raw();

  /** @type {ReturnType<typeof createStreamView> | undefined} */
  let view;

  $effect(() => {
    const element = codeElement;
    if (!element) return;
    const current = untrack(() =>
      createStreamView(element, {
        code,
        language,
        done,
        caret,
        autoScroll,
        onHighlight: (highlighted) => onhighlight?.({ highlighted }),
        onDone: () => ondone?.(),
      }),
    );
    view = current;
    return () => {
      current.destroy();
      view = undefined;
    };
  });

  $effect(() => {
    const settings = { code, language, done, caret, autoScroll };
    // `done` highlights in this call, and `onhighlight` may read state.
    untrack(() => view?.update(settings));
  });

  // The rest of the script is for `virtualize`.

  /** @type {HTMLElement | undefined} */
  let probe = $state.raw();
  let lineHeight = $state(16);
  let scrollTop = $state(0);
  let clientHeight = $state(0);

  let stickToBottom = true;
  // scrollTop right after the last pin to the bottom.
  /** @type {number | undefined} */
  let pinnedScrollTop;

  const doc = $derived(
    virtualize && mounted
      ? createTokenizedDocument({ language, checkpointInterval })
      : undefined,
  );

  // `doc` changes in place, so this is a new object for each `code`. It is
  // separate from `rendered` so that scrolling never calls setCode().
  const content = $derived.by(() => {
    doc?.setCode(code);
    return { lineCount: doc?.lineCount() ?? 0 };
  });
  const lineCount = $derived(content.lineCount);

  const rendered = $derived.by(() => {
    const { start, end } = windowRange({
      scrollTop,
      clientHeight,
      lineHeight,
      overscan,
      total: content.lineCount,
    });
    return { start, end, lines: doc?.lineRange(start, end) ?? [] };
  });
  const start = $derived(rendered.start);
  const end = $derived(rendered.end);

  // An effect, so the new rows are in the DOM.
  $effect(() => {
    if (!doc) return;
    const detail = { start, end, lineCount };
    untrack(() => onwindowchange?.(detail));
  });

  // Derived, so `done={a || b}` counts as a change only when its value does.
  const virtualDone = $derived(virtualize && done);
  $effect(() => {
    if (virtualDone) untrack(() => ondone?.());
  });

  /** @type {number | undefined} */
  let scrollFrame;
  /** @type {number | undefined} */
  let syncFrame;

  /** @param {Parameters<NonNullable<typeof onscroll>>[0]} event */
  function handleScroll(event) {
    if (!container) return;
    const top = container.scrollTop;
    // The document may have grown since the last pin, and the next frame pins
    // again, so only a scroll up from the pin unsticks.
    stickToBottom =
      (pinnedScrollTop !== undefined && top >= pinnedScrollTop - 4) ||
      container.scrollHeight - top - container.clientHeight <= 4;
    if (!stickToBottom) pinnedScrollTop = undefined;
    // Coalesce scroll bursts into one window recompute per frame.
    scrollFrame ??= requestAnimationFrame(() => {
      scrollFrame = undefined;
      if (container) scrollTop = container.scrollTop;
    });
    onscroll?.(event);
  }

  /** @param {HTMLElement} element */
  function maxScrollTop(element) {
    return Math.max(0, element.scrollHeight - element.clientHeight);
  }

  function readContainer() {
    if (!container) return;
    scrollTop = container.scrollTop;
    clientHeight = container.clientHeight;
  }

  // Each sync forces a layout, and a stream can push several chunks a frame.
  $effect(() => {
    if (!doc) return;
    void content;
    syncFrame ??= requestAnimationFrame(() => {
      syncFrame = undefined;
      syncScroll();
    });
  });

  // Line count at the last sync, to tell a shrink from growth.
  let syncedLineCount = 0;

  // Stick to the growing bottom, or clamp scrollTop if the document shrank.
  function syncScroll() {
    if (!container) return;
    const shrank = lineCount < syncedLineCount;
    syncedLineCount = lineCount;
    if (autoScroll && stickToBottom) {
      container.scrollTop = container.scrollHeight;
      pinnedScrollTop = container.scrollTop;
    } else {
      pinnedScrollTop = undefined;
      // Growth can't push scrollTop past the end, so skip the layout read.
      if (!shrank) return;
      const max = maxScrollTop(container);
      if (container.scrollTop > max) container.scrollTop = max;
    }
    readContainer();
  }

  $effect(() => {
    const element = container;
    if (!virtualize || !element) return;
    watchLineHeight(
      () => probe,
      () => lineHeight,
      (height) => (lineHeight = height),
      tick,
    );
    tick().then(readContainer);
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => {
      clientHeight = element.clientHeight;
    });
    observer.observe(element);
    return () => observer.disconnect();
  });

  /**
   * Scroll a given line into the rendered window.
   * @param {number} line
   */
  export function scrollToLine(line) {
    if (!container) return;
    if (virtualize) {
      const target = Math.max(0, Math.min(line, lineCount)) * lineHeight;
      container.scrollTop = Math.min(target, maxScrollTop(container));
      scrollTop = container.scrollTop;
    } else {
      container
        .querySelector(`[data-line="${line}"]`)
        ?.scrollIntoView({ block: "nearest" });
    }
  }

  // Last, so the effects above run again once the mounted markup is in place.
  onMount(() => {
    mounted = true;
    return () => {
      if (scrollFrame !== undefined) cancelAnimationFrame(scrollFrame);
      if (syncFrame !== undefined) cancelAnimationFrame(syncFrame);
    };
  });
</script>

{#if virtualize}
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <pre
    bind:this={container}
    class:hljs={true}
    class:shl-virtual={true}
    tabindex="0"
    role="region"
    aria-label={label ?? region?.label ?? "Code"}
    aria-busy={!done}
    onscroll={handleScroll}
    {...rest}><code
      >{#if !mounted}{code}{:else}<span
        class="shl-virtual-sizer"
        style="height: {lineCount * lineHeight}px;"
        ><span
          class="shl-virtual-window"
          style="transform: translateY({start * lineHeight}px);"
          >{#each rendered.lines as line, i (start + i)}<span
            class="highlight-stream-line"
            data-line={start + i}>{@html line}</span
          >{#if caret && !done && start + i === lineCount - 1}<span
            class="highlight-stream-caret"
            aria-hidden="true"></span>{/if}{"\n"}{/each}</span
        ></span
      >{/if}</code
    ><span
      bind:this={probe}
      class="shl-virtual-probe highlight-stream-line"
      aria-hidden="true">&nbsp;</span
    ></pre>
{:else}
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <pre
    bind:this={container}
    aria-busy={!done}
    {onscroll}
    {...rest}>{#if mounted}<code
      bind:this={codeElement}
      class="hljs"
      tabindex="0"
      role="region"
      aria-label={label ?? region?.label ?? "Code"}></code>{:else}<code
      class:hljs={true}
      tabindex="0"
      role="region"
      aria-label={label ?? region?.label ?? "Code"}>{@html firstHtml}</code
    >{/if}</pre>
{/if}

<span class="visually-hidden" role="status" aria-live="polite"
  >{done ? doneText : ""}</span
>

<style>
  pre {
    direction: ltr;
  }

  .shl-virtual {
    display: block;
    position: relative;
    overflow: auto;
    /* Must beat a consumer inline style, not just cascade order. */
    white-space: pre !important;
    margin: 0;
  }

  /* Draw the ring inside, or the scroller clips it in Safari. */
  .shl-virtual:focus-visible,
  code:focus-visible {
    outline-offset: -2px;
  }

  .shl-virtual-sizer {
    display: block;
    position: relative;
  }

  .shl-virtual-window {
    display: block;
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
  }

  .shl-virtual-probe {
    position: absolute;
    visibility: hidden;
    pointer-events: none;
  }

  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
  }

  /* Global: the stream view creates the caret outside the template. */
  :global(.highlight-stream-caret) {
    display: inline-block;
    width: var(--caret-width, 0.6em);
    height: var(--caret-height, 1.1em);
    margin-left: var(--caret-gap, 1px);
    vertical-align: text-bottom;
    background: var(--caret-color, currentColor);
    /* Blinks under prefers-reduced-motion too: it shows the stream is live. */
    animation: highlight-stream-blink var(--caret-blink, 1s) step-end infinite;
  }

  @keyframes -global-highlight-stream-blink {
    50% {
      opacity: 0;
    }
  }
</style>
