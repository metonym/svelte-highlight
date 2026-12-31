<script>
  import { untrack } from "svelte";

  /** @type {import("./FileTabs.svelte.d.ts").FileTabsProps} */
  let { files, active = $bindable(), onchange, children, ...rest } = $props();

  const id = $props.id();
  const baseId = `svelte-highlight-file-tabs-${id}`;

  /** @type {HTMLDivElement | undefined} */
  let root = $state.raw();

  /** @type {HTMLButtonElement[]} */
  const tabs = $state([]);

  // Not a `$bindable` fallback: that throws on `bind:active={undefined}`.
  // Picking the first file isn't a change, so `onchange` stays quiet.
  if (active === undefined) active = untrack(() => files[0]);

  // Picks a neighbor when the active file disappears from `files`.
  let lastIndex = 0;

  /** `active`, or the file that replaces it when `files` doesn't have it. */
  const current = $derived(
    active !== undefined && files.includes(active)
      ? active
      : files[Math.min(lastIndex, files.length - 1)],
  );
  const activeIndex = $derived(
    current === undefined ? -1 : files.indexOf(current),
  );

  $effect.pre(() => {
    lastIndex = Math.max(0, activeIndex);
    if (current === active) return;
    active = current;
    if (current !== undefined) {
      untrack(() => onchange?.({ active: current }));
    }
  });

  // Seeded to `current` so mount doesn't scroll the page to the active tab.
  let scrolledTo = untrack(() => current);

  $effect(() => {
    if (current === scrolledTo) return;
    scrolledTo = current;
    untrack(() => tabs[activeIndex])?.scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });
  });

  /** @param {string} file */
  function selectTab(file) {
    if (file === current) return;
    active = file;
    onchange?.({ active: file });
  }

  /**
   * WAI-ARIA tabs keyboard navigation.
   * @param {KeyboardEvent} event
   * @param {number} index
   */
  function handleKeydown(event, index) {
    const lastIndex = files.length - 1;
    let nextIndex = index;

    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        nextIndex = index === lastIndex ? 0 : index + 1;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        nextIndex = index === 0 ? lastIndex : index - 1;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = lastIndex;
        break;
      default:
        return;
    }

    event.preventDefault();
    selectTab(/** @type {string} */ (files[nextIndex]));
    tabs[nextIndex]?.focus();
  }

  // Match active tab colors to `.hljs`; transparent/inherit at SSR.
  $effect(() => {
    void current;
    const code = root?.querySelector(".tabpanel .hljs");

    if (root && code) {
      const { backgroundColor, color } = getComputedStyle(code);
      root.style.setProperty(
        "--tab-active-resolved-background",
        backgroundColor,
      );
      root.style.setProperty("--tab-active-resolved-color", color);
    }
  });
</script>

<div bind:this={root} {...rest} class={rest.class ?? "file-tabs"}>
  <div role="tablist" class="tablist">
    {#each files as file, index (file)}
      <button
        bind:this={tabs[index]}
        type="button"
        role="tab"
        id="{baseId}-tab-{index}"
        class={["tab", { active: file === current }]}
        aria-controls="{baseId}-panel"
        tabindex={file === current ? 0 : -1}
        aria-selected={file === current}
        onclick={() => selectTab(file)}
        onkeydown={(event) => handleKeydown(event, index)}
      >
        {file}
      </button>
    {/each}
  </div>

  <div
    role="tabpanel"
    id="{baseId}-panel"
    class="tabpanel"
    aria-labelledby={activeIndex === -1
      ? undefined
      : `${baseId}-tab-${activeIndex}`}
  >
    {@render children?.({ active: current })}
  </div>
</div>

<style>
  .file-tabs {
    display: flex;
    flex-direction: column;
  }

  .tablist {
    display: flex;
    gap: var(--file-tabs-gap, 0);
    overflow-x: auto;
    background-color: var(--file-tabs-background, inherit);
    background-repeat: no-repeat;
    background-size: var(--tab-overflow-fade, 1.5rem) 100%;
    background-position: left, right, left, right;
    /* `local` covers scroll with the content, hiding the `scroll` shadows
       beneath them until the corresponding edge is scrolled out of view. */
    background-attachment: local, local, scroll, scroll;
    background-image:
      linear-gradient(
        to right,
        var(--file-tabs-background, inherit),
        var(--file-tabs-background, inherit)
      ),
      linear-gradient(
        to left,
        var(--file-tabs-background, inherit),
        var(--file-tabs-background, inherit)
      ),
      linear-gradient(to right, rgba(0, 0, 0, 0.18), rgba(0, 0, 0, 0)),
      linear-gradient(to left, rgba(0, 0, 0, 0.18), rgba(0, 0, 0, 0));
  }

  .tab {
    display: inline-flex;
    align-items: center;
    padding: var(--tab-padding, 0.5em 1em);
    font: inherit;
    color: var(--tab-color, inherit);
    background: var(--tab-background, transparent);
    border: 0;
    cursor: pointer;
    white-space: nowrap;
    opacity: var(--tab-inactive-opacity, 0.55);
    transition:
      opacity 0.1s ease,
      background-color 0.1s ease;
  }

  .tab:hover {
    opacity: 1;
  }

  .tab.active {
    opacity: 1;
    color: var(--tab-active-color, var(--tab-active-resolved-color, inherit));
    background: var(
      --tab-active-background,
      var(--tab-active-resolved-background, transparent)
    );
  }

  .tab:focus-visible {
    outline: var(--tab-focus-outline, 2px solid currentColor);
    outline-offset: -2px;
  }
</style>
