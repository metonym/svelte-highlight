<script>
  /**
   * @typedef {object} Props
   * @property {() => Promise<{ default: import("svelte").Component<any> }>} load
   * @property {number} [height] Reserved height until the demo mounts.
   */

  /** @type {Props} */
  let { load, height = 400 } = $props();

  /** @type {import("svelte").Component<any> | undefined} */
  let Demo = $state();
  /** @type {HTMLDivElement} */
  let el;

  // Demos stream, measure and tokenize on mount, so mounting all of them
  // at once cost `/` about 1 s of main thread. Mount each one near view.
  $effect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        load().then((module) => (Demo = module.default));
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  });
</script>

<div bind:this={el} style:min-height={Demo ? undefined : `${height}px`}>
  {#if Demo}<Demo />{/if}
</div>
