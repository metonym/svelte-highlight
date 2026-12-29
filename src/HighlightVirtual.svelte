<script>
  import { getContext, onMount, tick, untrack } from "svelte";
  import { CODE_REGION } from "./code-region.js";
  import { createTokenizedDocument } from "./tokenized-document.js";
  import { watchLineHeight, windowRange } from "./virtual-window.js";

  /** @type {import("./HighlightVirtual.svelte.d.ts").HighlightVirtualProps} */
  const {
    code,
    language,
    overscan = 12,
    checkpointInterval = 100,
    tokenizeAhead = false,
    label,
    onwindowchange,
    ontokenize,
    onscroll,
    ...rest
  } = $props();

  /** @type {import("./code-region.d.ts").CodeRegion | undefined} */
  const region = getContext(CODE_REGION);

  /** @type {HTMLElement | undefined} */
  let container = $state.raw();
  /** @type {HTMLElement | undefined} */
  let probe = $state.raw();

  // Uniform line height, measured from the probe line.
  let lineHeight = $state(16);
  let scrollTop = $state(0);
  let clientHeight = $state(0);

  // Flips in onMount so the first client render matches the SSR markup.
  let hydrated = $state(false);

  const source = $derived(typeof code === "string" ? code : String(code ?? ""));
  const doc = $derived(
    createTokenizedDocument({ language, checkpointInterval }),
  );

  // `doc` changes in place, so this is a new object for each `source`. It is
  // separate from `rendered` so that scrolling never calls setCode() (an
  // O(len) prefix check).
  const content = $derived.by(() => {
    doc.setCode(source);
    return { lineCount: doc.lineCount() };
  });
  const lineCount = $derived(content.lineCount);

  // Before mount, the first lines render highlighted and the rest as plain
  // text, on the server and in the first client render alike, so hydration
  // keeps them. The cap keeps the server's work independent of length.
  const PRERENDER_LINES = 100;
  const prerendered = $derived.by(() => {
    if (hydrated) return undefined;
    void content;
    // The offset after the last line rendered highlighted.
    let cut = 0;
    let lines = 0;
    while (lines < PRERENDER_LINES && cut < source.length) {
      const newline = source.indexOf("\n", cut);
      cut = newline === -1 ? source.length : newline + 1;
      lines++;
    }
    const head = doc.lineRange(0, lines).join("\n");
    return {
      head: source.slice(0, cut).endsWith("\n") ? `${head}\n` : head,
      rest: source.slice(cut),
    };
  });

  const rendered = $derived.by(() => {
    const { start, end } = windowRange({
      scrollTop,
      clientHeight,
      lineHeight,
      overscan,
      total: content.lineCount,
    });
    return { start, end, lines: doc.lineRange(start, end) };
  });

  // An effect, so listeners that paint into the new rows find them in the DOM.
  const start = $derived(rendered.start);
  const end = $derived(rendered.end);
  $effect(() => {
    if (!hydrated) return;
    const detail = { start, end, lineCount };
    untrack(() => onwindowchange?.(detail));
  });

  /** @param {HTMLElement} element */
  function maxScrollTop(element) {
    return Math.max(0, element.scrollHeight - element.clientHeight);
  }

  function readContainer() {
    if (!container) return;
    scrollTop = container.scrollTop;
    clientHeight = container.clientHeight;
  }

  // Clamps scrollTop if the document shrank past the current position.
  // Growth can't, so it skips the layout read a stream would force per chunk.
  let syncedLineCount = 0;
  $effect(() => {
    const shrank = lineCount < syncedLineCount;
    syncedLineCount = lineCount;
    if (!shrank || !container) return;
    const max = maxScrollTop(container);
    if (container.scrollTop > max) container.scrollTop = max;
    readContainer();
  });

  /** @type {number | undefined} */
  let frame;

  /** @param {Parameters<NonNullable<typeof onscroll>>[0]} event */
  function handleScroll(event) {
    // Coalesce scroll bursts into one window recompute per frame.
    frame ??= requestAnimationFrame(() => {
      frame = undefined;
      if (container) scrollTop = container.scrollTop;
    });
    onscroll?.(event);
  }

  const requestIdle =
    typeof requestIdleCallback === "function"
      ? (/** @type {IdleRequestCallback} */ callback) =>
          requestIdleCallback(callback, { timeout: 1000 })
      : (/** @type {IdleRequestCallback} */ callback) =>
          setTimeout(
            () => callback({ didTimeout: false, timeRemaining: () => 8 }),
            16,
          );
  const cancelIdle =
    typeof cancelIdleCallback === "function"
      ? cancelIdleCallback
      : clearTimeout;

  $effect(() => {
    if (!hydrated || !tokenizeAhead) return;
    void content;
    const current = doc;
    const batch = checkpointInterval;
    /** @type {any} */
    let handle;
    /** @param {IdleDeadline} deadline */
    const step = (deadline) => {
      let done = false;
      // At least one batch per callback, so a busy page still progresses.
      do {
        done = current.tokenizeThrough(current.tokenizedThrough() + batch);
      } while (!done && deadline.timeRemaining() > 2);
      // Before the callback, which may unmount the component.
      if (!done) handle = requestIdle(step);
      ontokenize?.({
        through: done ? current.lineCount() : current.tokenizedThrough(),
        lineCount: current.lineCount(),
      });
    };
    handle = requestIdle(step);
    return () => cancelIdle(handle);
  });

  /**
   * Scroll a given line into the rendered window, without animation.
   * @param {number} line
   * @param {{ align?: "start" | "center" }} [options]
   */
  export function scrollToLine(line, options = {}) {
    if (!container) return;
    const lineTop = Math.max(0, Math.min(line, lineCount)) * lineHeight;
    const target =
      options.align === "center"
        ? lineTop - (container.clientHeight - lineHeight) / 2
        : lineTop;
    container.scrollTop = Math.max(
      0,
      Math.min(target, maxScrollTop(container)),
    );
    scrollTop = container.scrollTop;
  }

  // Last, so the effects above run again once the mounted markup is in place.
  onMount(() => {
    watchLineHeight(
      () => probe,
      () => lineHeight,
      (height) => (lineHeight = height),
      tick,
    );
    hydrated = true;
    tick().then(readContainer);

    /** @type {ResizeObserver | undefined} */
    let resizeObserver;
    if (typeof ResizeObserver !== "undefined" && container) {
      resizeObserver = new ResizeObserver(() => {
        if (container) clientHeight = container.clientHeight;
      });
      resizeObserver.observe(container);
    }

    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
    };
  });
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<pre
  bind:this={container}
  class:shl-virtual={true}
  class:hljs={true}
  tabindex="0"
  role="region"
  aria-label={label ?? region?.label ?? "Code"}
  onscroll={handleScroll}
  {...rest}><code
    >{#if prerendered}{@html prerendered.head}{prerendered.rest}{:else}<span
      class="shl-virtual-sizer"
      style="height: {lineCount * lineHeight}px;"
      ><span
        class="shl-virtual-window"
        style="transform: translateY({start * lineHeight}px);"
        >{#each rendered.lines as line, i (start + i)}<span
          class="shl-virtual-line"
          data-line={start + i}>{@html line}</span
        >{"\n"}{/each}</span
      ></span
    >{/if}</code
  ><span
    bind:this={probe}
    class="shl-virtual-probe shl-virtual-line"
    aria-hidden="true">&nbsp;</span
  ></pre>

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

  /* Draw the ring inside, or a clipping parent hides it in Safari. */
  .shl-virtual:focus-visible {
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

  .shl-virtual-line {
    display: inline;
  }

  .shl-virtual-probe {
    position: absolute;
    visibility: hidden;
    pointer-events: none;
  }
</style>
