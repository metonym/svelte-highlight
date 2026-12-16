// Playwright CT's `test` and `mount` on statius: every fixture is built into
// one host page (build.ts, host.ts), and mount() swaps one in place.
import { expect } from "statius";
import {
  createComponentTest,
  type MountOptions,
  type MountResult,
} from "statius/ct";

const base = createComponentTest({ page: "/host.html" });

// A file's tests share one host page, so module state (the grammar registry),
// loaded chunks and globals a fixture deletes (CSS.highlights) leak into
// later tests. Playwright CT gives each test a new page, so load the host
// page anew whenever a test could see what an earlier one left.
let dirty = false;
const needsCleanPage = (name: string) => name.startsWith("HighlightAuto");

export const test = base.extend<{
  // The preload turns a `.test.svelte` import into its name, so the
  // component a test passes is a string at run time.
  mount: (component: unknown, options?: MountOptions) => Promise<MountResult>;
}>({
  mount: async ({ mount, page }, use) => {
    let fresh = false;
    // Leaving the host page makes the next mount load it anew; the blank
    // component mounts nothing, so the test's own setup runs on that page.
    const reloadHost = async () => {
      await page.goto("about:blank");
      await mount("__blank");
      fresh = true;
    };
    if (dirty) await reloadHost();
    // As in Playwright CT, the test starts on the host page, so what it
    // does to the page before mounting (deleting a global) stays done.
    else await mount("__blank");
    dirty = false;
    // A chunk the host page already imported never hits the network, so a
    // test that routes one needs a page that hasn't loaded it.
    const route = page.route;
    page.route = (async (...args: Parameters<typeof route>) => {
      if (!fresh) await reloadHost();
      return route.apply(page, args);
    }) as typeof page.route;
    try {
      await use(async (component, options) => {
        const name = String(component);
        if (!fresh && needsCleanPage(name)) await reloadHost();
        fresh = true;
        return mount(name, options);
      });
    } finally {
      // The page outlives the test, so the next test wraps the original.
      page.route = route;
      // A test that deleted CSS.highlights, or mounted a fixture that added
      // global CSS, leaves the next test a page Playwright wouldn't.
      dirty = await page
        .evaluate(
          () =>
            !("highlights" in CSS) ||
            document.querySelector("style[data-fixture-css]") !== null,
        )
        .catch(() => true);
    }
  },
});
export { expect };
