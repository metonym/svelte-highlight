/**
 * svelte-bun's options for the site: the dev server loads this module from
 * `bunfig.toml`, and the build spreads `options` with its own `production`,
 * `side` and `load`.
 */
import path from "node:path";
import { optimizeImports } from "carbon-preprocess-svelte";
import { svelte, type SvelteBunOptions } from "svelte-bun";

export const ROOT = path.resolve(import.meta.dirname, "../..");

export const options = {
  root: ROOT,
  cache: true,
  // Bun links only the entry's CSS, not a lazy page chunk's, so each page
  // brings its components' styles in its JS (and the prerender, in <head>).
  css: "injected",
  preprocess: [optimizeImports()],
} satisfies SvelteBunOptions;

export default svelte(options);
