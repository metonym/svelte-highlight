import { basename } from "node:path";

// The tests import their fixtures as components, as Playwright CT does.
// The host page has them all built in, so mount() needs only the name.
const FIXTURE = /\.test\.svelte$/;

Bun.plugin({
  name: "e2e-fixture-names",
  setup(build) {
    build.onLoad({ filter: FIXTURE }, (args) => ({
      contents: `export default ${JSON.stringify(basename(args.path, ".test.svelte"))};`,
      loader: "js",
    }));
  },
});
