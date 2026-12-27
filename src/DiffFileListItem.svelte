<script>
  // One mounted file of a DiffFileList. Internal.

  import { onMount, untrack } from "svelte";
  import DiffView from "./DiffView.svelte";
  import { createDiffController } from "./diff-controller.js";

  /**
   * @type {{
   *   file: import("./DiffFileList.svelte.d.ts").DiffFile,
   *   languageFor: NonNullable<import("./DiffFileList.svelte.d.ts").DiffFileListProps["languageFor"]>,
   *   options: Partial<import("./diff-controller.js").DiffControllerOptions>,
   *   viewProps: Omit<import("./DiffView.svelte.d.ts").DiffViewProps, "diff">,
   *   onStats: (stats: { additions: number, deletions: number, changes: number }) => void,
   * }}
   */
  const { file, languageFor, options, viewProps, onStats } = $props();

  const diff = createDiffController();

  function syncController() {
    const next = options;
    const { patch, before = "", after = "" } = file;
    untrack(() => {
      diff.setOptions(next);
      if (patch) diff.setPatch(patch);
      else diff.update(before, after);
    });
  }

  // A language given directly applies now, so a server-rendered diff is
  // highlighted. A promise resolves after mount.
  const picked = untrack(() => file.language ?? languageFor(file.path));
  if (picked && !("then" in picked)) diff.setOptions({ language: picked });

  // The direct call is for the server, which doesn't run effects.
  syncController();
  $effect.pre(syncController);

  const { additions, deletions, changes } = $derived($diff.stats());
  $effect(() => {
    const stats = { additions, deletions, changes };
    untrack(() => onStats(stats));
  });

  onMount(() => {
    if (!picked || !("then" in picked)) return;
    let alive = true;
    picked.then(
      (language) => {
        if (alive && language) diff.setOptions({ language });
      },
      () => {},
    );
    return () => {
      alive = false;
    };
  });
</script>

<DiffView {diff} keyboard {...viewProps} />
