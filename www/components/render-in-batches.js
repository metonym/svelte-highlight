import { onMount } from "svelte";
import { writable } from "svelte/store";

/**
 * How many of `total` rows to render: `batch` in the prerendered HTML, then
 * `batch` more per task after mount. Hydrating every row of a long list
 * at once blocks the page for hundreds of milliseconds.
 * @param {number} total
 * @param {number} [batch]
 */
export function renderInBatches(total, batch = 24) {
  const count = writable(Math.min(batch, total));
  onMount(() => {
    /** @type {ReturnType<typeof setTimeout>} */
    let timer;
    const grow = () =>
      count.update((n) => {
        const next = Math.min(total, n + batch);
        if (next < total) timer = setTimeout(grow);
        return next;
      });
    timer = setTimeout(grow);
    return () => clearTimeout(timer);
  });
  return count;
}
