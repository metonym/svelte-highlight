<script>
  /** @typedef {import("./DiffFileList.svelte.d.ts").DiffFile} DiffFile */

  import { tick, untrack } from "svelte";
  import { SvelteMap, SvelteSet } from "svelte/reactivity";
  import DiffFileListItem from "./DiffFileListItem.svelte";
  import { languageNameForPath } from "./diff-languages.js";
  import { loadLanguage } from "./load-language.js";

  /** @type {import("./DiffFileList.svelte.d.ts").DiffFileListProps} */
  const {
    files,
    view = "unified",
    context = 3,
    wordDiff = true,
    ignoreWhitespace = false,
    wrap = false,
    review = false,
    palette = "default",
    maxHeight = 640,
    languageFor = defaultLanguageFor,
    windowing = "windowed",
    rootMargin = "1500px 0px",
    root = null,
    collapsible = true,
    header,
    class: className,
    ...rest
  } = $props();

  /** @param {string} path */
  function defaultLanguageFor(path) {
    const name = languageNameForPath(path);
    return name ? loadLanguage(name) : undefined;
  }

  // Before a file has rendered, its height is a guess from its size.
  const ESTIMATED_LINE = 18;

  /** @param {DiffFile} file @param {number} index */
  const keyOf = (file, index) =>
    file.key ?? `${index}\u0000${file.oldPath ?? file.path}\u0000${file.path}`;

  // Before mount, the first files down to about a screen and a half render,
  // on the server and in the first client render alike, so a server-rendered
  // page shows them and hydration keeps them. Windowing takes over on mount.
  const PRERENDER_HEIGHT = 1500;

  /** @type {SvelteSet<string>} */
  const mounted = new SvelteSet(untrack(initialFiles));
  // Without an IntersectionObserver, no file can wait for its turn.
  let mountAll = $state(false);

  function initialFiles() {
    /** @type {string[]} */
    const keys = [];
    let top = 0;
    for (const [index, file] of files.entries()) {
      if (top >= PRERENDER_HEIGHT) break;
      keys.push(keyOf(file, index));
      top += estimate(file);
    }
    return keys;
  }

  /** @type {SvelteMap<string, number>} */
  const heights = new SvelteMap();
  /** @type {SvelteMap<string, { additions: number, deletions: number, changes: number }>} */
  const stats = new SvelteMap();
  /** @type {SvelteSet<string>} */
  const collapsed = new SvelteSet();

  /** @type {HTMLElement[]} */
  const sections = [];

  /** @param {DiffFile} file */
  function estimate(file) {
    const lines = file.patch
      ? file.patch.hunks.reduce((n, h) => n + h.lines.length + 1, 0)
      : Math.max(
          (file.before ?? "").split("\n").length,
          (file.after ?? "").split("\n").length,
        );
    const px = Math.max(1, lines) * ESTIMATED_LINE;
    return maxHeight === null ? px : Math.min(maxHeight, px);
  }

  /** @param {DiffFile} file */
  function isEmpty(file) {
    if (file.status === "binary") return true;
    if (file.patch) return file.patch.hunks.length === 0;
    return (file.before ?? "") === (file.after ?? "");
  }

  /** @param {DiffFile} file @param {string} key */
  function statsOf(file, key) {
    if (file.patch) {
      return {
        additions: file.patch.additions,
        deletions: file.patch.deletions,
        changes: file.patch.hunks.length,
      };
    }
    return stats.get(key);
  }

  /** @param {string} key */
  function toggle(key) {
    if (!collapsible) return;
    if (!collapsed.delete(key)) collapsed.add(key);
  }

  /** @type {IntersectionObserver | undefined} */
  let observer;

  // Files above the viewport change height as they mount or unmount (an
  // estimate becomes a measurement). Keep the first file in view where it
  // was: remember it on scroll, and after any resize scroll by however far
  // it moved. If the browser's own scroll anchoring already corrected it,
  // it hasn't moved and nothing happens.
  /** @type {ResizeObserver | undefined} */
  let resizer;
  /** @type {HTMLElement | null} */
  let anchor = null;
  let anchorTop = 0;
  // Where our own correction left the scroll, so its scroll event doesn't
  // re-anchor mid-correction.
  let correctedTo = Number.NaN;

  const viewTop = () => (root ? root.getBoundingClientRect().top : 0);
  const scrollPosition = () => (root ? root.scrollTop : window.scrollY);

  function onScroll() {
    if (scrollPosition() === correctedTo) {
      correctedTo = Number.NaN;
      return;
    }
    captureAnchor();
  }

  /** First file whose top is at or below the top of the view. */
  function captureAnchor() {
    const top = viewTop();
    let lo = 0;
    let hi = sections.length - 1;
    /** @type {HTMLElement | null} */
    let found = null;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      const section = sections[mid];
      if (!section) break;
      if (section.getBoundingClientRect().top >= top - 1) {
        found = section;
        hi = mid - 1;
      } else {
        lo = mid + 1;
      }
    }
    anchor = found;
    anchorTop = found ? found.getBoundingClientRect().top : 0;
  }

  function onResize() {
    if (!anchor?.isConnected) return;
    const drift = anchor.getBoundingClientRect().top - anchorTop;
    if (Math.abs(drift) < 0.5) return;
    if (root) root.scrollTop += drift;
    else window.scrollBy(0, drift);
    correctedTo = scrollPosition();
    anchorTop = anchor.getBoundingClientRect().top;
  }

  /** @param {IntersectionObserverEntry[]} entries */
  function onIntersect(entries) {
    // Measure where the reader is before anything mounts or unmounts.
    captureAnchor();
    for (const entry of entries) {
      const el = /** @type {HTMLElement} */ (entry.target);
      const key = el.dataset.key;
      if (key === undefined) continue;
      if (entry.isIntersecting) {
        mounted.add(key);
      } else if (windowing === "windowed" && mounted.has(key)) {
        const body = el.querySelector(".shl-diff-file-body");
        if (body) heights.set(key, body.getBoundingClientRect().height);
        mounted.delete(key);
      }
    }
  }

  /**
   * @param {HTMLElement} node
   * @param {string} key
   */
  function track(node, key) {
    node.dataset.key = key;
    observer?.observe(node);
    resizer?.observe(node);
    return {
      /** @param {string} next */
      update(next) {
        node.dataset.key = next;
      },
      destroy() {
        observer?.unobserve(node);
        resizer?.unobserve(node);
      },
    };
  }

  /**
   * Scroll a file's header into view. The files around it mount first, so
   * they have real heights before the reader sees them.
   * @param {number} index
   * @param {ScrollIntoViewOptions} [options]
   */
  export async function scrollToFile(index, options = { block: "start" }) {
    if (!files[index]) return;
    const mountedBefore = mounted.size;
    for (
      let i = Math.max(0, index - 3);
      i <= Math.min(files.length - 1, index + 3);
      i++
    ) {
      mounted.add(keyOf(/** @type {DiffFile} */ (files[i]), i));
    }
    if (mounted.size !== mountedBefore) {
      await tick();
      // One frame, so the new files lay out and measure their rows.
      await new Promise((resolve) => requestAnimationFrame(resolve));
    }
    sections[index]?.scrollIntoView(options);
    captureAnchor();
  }

  $effect(() => {
    if (typeof IntersectionObserver === "undefined") {
      mountAll = true;
      return;
    }
    const seen = new IntersectionObserver(onIntersect, { root, rootMargin });
    const resized =
      typeof ResizeObserver === "undefined"
        ? undefined
        : new ResizeObserver(onResize);
    observer = seen;
    resizer = resized;
    const scroller = root ?? window;
    scroller.addEventListener("scroll", onScroll, { passive: true });
    captureAnchor();
    for (const section of sections) {
      if (!section) continue;
      seen.observe(section);
      resized?.observe(section);
    }
    return () => {
      seen.disconnect();
      resized?.disconnect();
      scroller.removeEventListener("scroll", onScroll);
    };
  });

  const options = $derived({ view, context, wordDiff, ignoreWhitespace });
  const viewProps = $derived({
    wrap,
    review,
    palette,
    style:
      maxHeight === null
        ? "height: auto;"
        : `height: auto; max-height: ${maxHeight}px;`,
  });

  const statusLabel = {
    modified: "Modified",
    added: "Added",
    deleted: "Deleted",
    renamed: "Renamed",
    binary: "Binary",
  };
</script>

<div {...rest} class="shl-diff-file-list shl-diff-theme {className ?? ''}">
  {#each files as file, index (keyOf(file, index))}
    {@const key = keyOf(file, index)}
    {@const fileStats = statsOf(file, key)}
    {@const isCollapsed = collapsed.has(key)}
    <section
      class="shl-diff-file"
      class:shl-diff-file-collapsed={isCollapsed}
      bind:this={sections[index]}
      use:track={key}
      aria-label={file.path}
    >
      {#if header}{@render header({
          file,
          index,
          stats: fileStats,
          collapsed: isCollapsed,
          toggle: () => toggle(key),
        })}{:else}
        <button
          type="button"
          class="shl-diff-file-header"
          aria-expanded={!isCollapsed}
          disabled={!collapsible}
          onclick={() => toggle(key)}
        >
          {#if collapsible}
            <span class="shl-diff-file-chevron" aria-hidden="true">▾</span>
          {/if}
          <span class="shl-diff-file-path">
            {file.status === "renamed" && file.oldPath
              ? `${file.oldPath} → ${file.path}`
              : file.path}
          </span>
          {#if file.status && file.status !== "modified"}
            <span class="shl-diff-file-status">{statusLabel[file.status]}</span>
          {/if}
          {#if fileStats}
            <span class="shl-diff-file-stats">
              <span class="shl-diff-file-add">+{fileStats.additions}</span>
              <span class="shl-diff-file-del">−{fileStats.deletions}</span>
            </span>
          {/if}
        </button>
      {/if}
      {#if !isCollapsed}
        {#if isEmpty(file)}
          <p class="shl-diff-file-empty">
            {file.status === "binary" ? "Binary file not shown" : "No changes"}
          </p>
        {:else if mountAll || windowing === "none" || mounted.has(key)}
          <div class="shl-diff-file-body">
            <DiffFileListItem
              {file}
              {languageFor}
              {options}
              {viewProps}
              onStats={(value) => stats.set(key, value)}
            />
          </div>
        {:else}
          <div
            class="shl-diff-file-placeholder"
            style="height: {heights.get(key) ?? estimate(file)}px;"
          ></div>
        {/if}
      {/if}
    </section>
  {/each}
</div>

<style>
  .shl-diff-file-list {
    overflow-anchor: none;
    display: flex;
    flex-direction: column;
    gap: var(--shl-diff-file-gap, 12px);
  }

  .shl-diff-file {
    border: 1px solid var(--shl-diff-rule, rgba(128, 128, 128, 0.25));
    border-radius: var(--shl-diff-file-radius, 6px);
    overflow: hidden;
  }

  .shl-diff-file-header {
    display: flex;
    align-items: center;
    gap: 1ch;
    width: 100%;
    padding: 6px 10px;
    border: 0;
    border-bottom: 1px solid var(--shl-diff-rule, rgba(128, 128, 128, 0.25));
    background: var(--shl-diff-file-header-background, transparent);
    color: inherit;
    font: inherit;
    font-size: 0.85em;
    text-align: left;
    cursor: pointer;
  }

  .shl-diff-file-header:disabled {
    cursor: default;
  }

  .shl-diff-file-collapsed .shl-diff-file-header {
    border-bottom: 0;
  }

  .shl-diff-file-chevron {
    transition: transform 0.1s;
  }

  .shl-diff-file-collapsed .shl-diff-file-chevron {
    transform: rotate(-90deg);
  }

  .shl-diff-file-path {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-family: var(--shl-diff-font, ui-monospace, Menlo, Consolas, monospace);
    /* overflow: hidden clips descenders under an inherited line-height: 1. */
    line-height: normal;
  }

  .shl-diff-file-status {
    padding: 0 6px;
    border-radius: 3px;
    border: 1px solid currentColor;
    opacity: 0.7;
    font-size: 0.9em;
  }

  .shl-diff-file-add {
    color: var(--shl-diff-add-accent, #3fb950);
  }

  .shl-diff-file-del {
    color: var(--shl-diff-del-accent, #f85149);
  }

  .shl-diff-file-empty {
    margin: 0;
    padding: 8px 10px;
    opacity: 0.6;
    font-size: 0.85em;
  }

  .shl-diff-file-placeholder {
    background: var(
      --shl-diff-file-placeholder,
      repeating-linear-gradient(
        -45deg,
        transparent 0 8px,
        rgba(128, 128, 128, 0.08) 8px 9px
      )
    );
  }

  @media (prefers-reduced-motion: reduce) {
    .shl-diff-file-chevron {
      transition: none;
    }
  }
</style>
