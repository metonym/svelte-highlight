<script>
  import { getContext, onMount, untrack } from "svelte";
  import { CODE_REGION } from "./code-region.js";
  import { linear } from "./typewriter-easing.js";
  import {
    buildUnitMarkup,
    computeWordBoundaries,
    createTypewriterSplitter,
    tokenizeTypewriter,
    unitText,
  } from "./typewriter-units.js";

  /** @type {import("./Typewriter.svelte.d.ts").TypewriterProps} */
  const {
    highlighted = "",
    speed = 30,
    play = true,
    easing = linear,
    granularity = "char",
    label,
    ondone,
    onprogress,
    ...rest
  } = $props();

  /** @type {import("./code-region.d.ts").CodeRegion | undefined} */
  const region = getContext(CODE_REGION);

  // Above this many units, per-char spans cost more than whole-string rebuilds.
  const UNIT_THRESHOLD = 20000;

  const EMPTY_PARTS = { head: "", tail: "" };

  let mounted = $state(false);
  let revealed = $state(0);

  // Derived, so typing restarts only when the string itself changes.
  const html = $derived(highlighted);
  const units = $derived(tokenizeTypewriter(html));
  // Assistive tech reads this full copy; the animated layer is aria-hidden.
  const text = $derived(unitText(units));
  const splitter = $derived(createTypewriterSplitter(units, html));
  const total = $derived(units.reduce((sum, unit) => sum + unit.visible, 0));
  const wordBoundaries = $derived(
    granularity === "word" ? computeWordBoundaries(units) : undefined,
  );
  const useUnitReveal = $derived(mounted && total <= UNIT_THRESHOLD);

  // SSR: full content up front.
  const parts = $derived(
    useUnitReveal
      ? EMPTY_PARTS
      : mounted
        ? splitter.splitAt(revealed)
        : { head: html, tail: "" },
  );

  /** @type {HTMLElement | undefined} */
  let contentEl = $state.raw();

  /** @type {HTMLElement[]} */
  let unitEls = [];

  /** @type {ReturnType<typeof tokenizeTypewriter> | undefined} */
  let paintedUnits;

  let revealedInDom = 0;

  /** @type {HTMLElement | undefined} */
  let caretMark;

  /** Full repaint only when `units` changes; otherwise reveals new units only. */
  function syncUnitDom() {
    if (!contentEl) return;

    if (paintedUnits !== units) {
      // eslint-disable-next-line svelte/no-dom-manipulating -- full repaint paints the built markup
      contentEl.innerHTML = buildUnitMarkup(units);
      unitEls = /** @type {HTMLElement[]} */ (
        Array.from(contentEl.getElementsByClassName("typewriter-unit"))
      );
      paintedUnits = units;
      revealedInDom = 0;
      caretMark = undefined;
      // Resolve to a literal so the caret inside a colored token span keeps
      // the base foreground (a live `currentColor` would inherit the token's).
      contentEl.style.setProperty(
        "--typewriter-caret-fg",
        getComputedStyle(contentEl).color,
      );
    }

    while (revealedInDom < revealed) {
      unitEls[revealedInDom]?.classList.remove("typewriter-hidden");
      revealedInDom++;
    }

    const next = revealed < total ? unitEls[revealed] : undefined;
    if (next !== caretMark) {
      caretMark?.classList.remove("typewriter-caret");
      next?.classList.add("typewriter-caret");
      caretMark = next;
    }
  }

  /**
   * Largest value in sorted `boundaries` that is `<= target`, or `0`.
   * @param {number} target
   * @param {number[]} boundaries
   * @returns {number}
   */
  function snapToWordBoundary(target, boundaries) {
    let lo = 0;
    let hi = boundaries.length - 1;
    let result = 0;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      const value = /** @type {number} */ (boundaries[mid]);
      if (value <= target) {
        result = value;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    return result;
  }

  /** @type {number | undefined} */
  let rafId;

  /** Excludes paused time. */
  let elapsedMs = 0;

  /** `undefined` right after a (re)start. @type {number | undefined} */
  let frameTime;

  let doneFired = false;

  function fireDone() {
    if (doneFired || total === 0) return;
    doneFired = true;
    ondone?.();
  }

  /**
   * Clamped to `[0, total]` since a custom `easing` may overshoot `[0, 1]`.
   * @param {number} now
   */
  function step(now) {
    rafId = undefined;
    if (frameTime !== undefined) elapsedMs += now - frameTime;
    frameTime = now;

    const duration = Math.max(0, speed) * total;
    const t = duration > 0 ? Math.min(1, elapsedMs / duration) : 1;
    let target = Math.round(easing(t) * total);
    if (wordBoundaries) target = snapToWordBoundary(target, wordBoundaries);
    const next = Math.min(total, Math.max(0, target));
    const advanced = next > revealed;
    if (advanced) revealed = next;
    if (useUnitReveal) syncUnitDom();

    // Before the callbacks, which may unmount the component.
    const complete = revealed >= total;
    if (!complete) rafId = requestAnimationFrame(step);
    if (advanced) onprogress?.({ revealed, total });
    if (complete) fireDone();
  }

  // Before the render, so new code never shows at the old position.
  $effect.pre(() => {
    void units;
    revealed = 0;
    elapsedMs = 0;
    doneFired = false;
  });

  // `revealed` stays untracked, or each frame would restart the loop.
  $effect(() => {
    void units;
    const playing = play;
    if (!mounted) return;
    if (useUnitReveal) untrack(syncUnitDom);
    if (untrack(() => revealed) >= total) {
      untrack(fireDone);
      return;
    }
    if (!playing) return;
    frameTime = undefined;
    rafId = requestAnimationFrame(step);
    return () => {
      if (rafId !== undefined) cancelAnimationFrame(rafId);
    };
  });

  onMount(() => {
    mounted = true;
  });
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<pre {...rest}><code
    class:hljs={true}
    tabindex="0"
    role="region"
    aria-label={label ?? region?.label ?? "Code"}
    ><span class="typewriter-visually-hidden">{text}</span><span
      aria-hidden="true"
      ><span
        class="typewriter-content"
        bind:this={contentEl}
        hidden={!useUnitReveal}
      ></span>{#if !useUnitReveal}{@html parts.head}{#if mounted && revealed < total}<span
        class="typewriter-caret"></span>{/if}<span class="typewriter-rest"
        >{@html parts.tail}</span
      >{/if}</span
    ></code
  ></pre>

<style>
  /* Draw the ring inside, or a scrolling <pre> clips it in Safari. */
  code:focus-visible {
    outline-offset: -2px;
  }

  .typewriter-rest {
    visibility: hidden;
  }

  .typewriter-caret {
    display: inline-block;
    width: var(--caret-width, 0.6em);
    height: var(--caret-height, 1.1em);
    margin-left: var(--caret-gap, 1px);
    vertical-align: text-bottom;
    background: var(--caret-color, currentColor);
    animation: typewriter-blink var(--caret-blink, 1s) step-end infinite;
  }

  /* JS-painted into `contentEl`, so must stay unscoped. */
  :global(.typewriter-unit.typewriter-hidden) {
    visibility: hidden;
  }

  /* Caret rides the next hidden unit's ::before, so no DOM node moves. */
  :global(.typewriter-unit.typewriter-caret)::before {
    content: "";
    visibility: visible;
    display: inline-block;
    width: var(--caret-width, 0.6em);
    height: var(--caret-height, 1.1em);
    margin-left: var(--caret-gap, 1px);
    vertical-align: text-bottom;
    background: var(--caret-color, var(--typewriter-caret-fg, currentColor));
    animation: typewriter-blink var(--caret-blink, 1s) step-end infinite;
  }

  .typewriter-visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
    user-select: none;
  }

  /* The reveal itself is the consumer's call; a blinking caret is not. */
  @media (prefers-reduced-motion: reduce) {
    .typewriter-caret,
    :global(.typewriter-unit.typewriter-caret)::before {
      animation: none;
    }
  }

  @keyframes typewriter-blink {
    50% {
      opacity: 0;
    }
  }
</style>
