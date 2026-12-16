import { createHost, lazy } from "svelte-bun/host";
import { fixtures } from "virtual:e2e-fixtures";
import Blank from "./Blank.svelte";

// Each fixture loads when a test first mounts it, as in Playwright CT, so a
// test can route a chunk no earlier fixture on the page has imported.
createHost({
  __blank: Blank,
  ...Object.fromEntries(
    Object.entries(fixtures).map(([name, load]) => [name, lazy(load)]),
  ),
});
