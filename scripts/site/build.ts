/**
 * Builds the site into `build/` with Bun.
 *
 * - The client bundle starts from `www/index.html`. carbon-preprocess-svelte
 *   prunes Carbon's CSS to what the site renders.
 * - A server build of `www/prerender.ts` renders each route into its own
 *   `index.html`, which the client hydrates.
 * - The HighlightDiff preview's git data, the sitemap and `www/public/`
 *   are written next to the pages.
 */
import fs from "node:fs";
import path from "node:path";
import { styleText } from "node:util";
import type { BunPlugin } from "bun";
import { optimizeCarbonBun } from "carbon-preprocess-svelte";
import { svelte } from "svelte-bun";
import { DIFF_DATA_PREFIX, diffDataFiles } from "./diff-data.ts";
import { options, ROOT } from "./svelte.ts";

const SITE = "https://svhe.onrender.com";
const OUTDIR = path.join(ROOT, "build");
const SERVER_OUTDIR = path.join(
  ROOT,
  "node_modules/.cache/svelte-highlight-site",
);
const APP_TARGET = '<div id="app"></div>';

/**
 * The server build renders markup only. CSS loads as text: a side-effect
 * import is a dead string, and a `with { type: "text" }` import still works.
 */
const cssAsText: BunPlugin = {
  name: "css-as-text",
  setup(build) {
    build.onLoad({ filter: /\.css$/ }, async ({ path }) => ({
      contents: await Bun.file(path).text(),
      loader: "text",
    }));
  },
};

const start = performance.now();
process.env.SITE_BUILD_TIME ??= new Date().toLocaleString();
fs.rmSync(OUTDIR, { recursive: true, force: true });

// As under Astro, only the CSS is pruned. optimizeComponents reprints a
// script's `<\/script>` escape as `</script>`, which ends the script early.
const carbon = optimizeCarbonBun({ root: ROOT, optimizeComponents: false });

const client = await Bun.build({
  entrypoints: [path.join(ROOT, "www/index.html")],
  root: ROOT,
  outdir: OUTDIR,
  publicPath: "/",
  target: "browser",
  splitting: true,
  minify: true,
  metafile: true,
  naming: {
    entry: "[name].[ext]",
    chunk: "_assets/[name]-[hash].[ext]",
    asset: "_assets/[name]-[hash].[ext]",
  },
  plugins: [carbon, svelte({ ...options, production: true })],
});
await carbon.pruneBuild(client);

fs.rmSync(SERVER_OUTDIR, { recursive: true, force: true });
const server = await Bun.build({
  entrypoints: [path.join(ROOT, "www/prerender.ts")],
  root: ROOT,
  outdir: SERVER_OUTDIR,
  target: "bun",
  splitting: true,
  plugins: [
    cssAsText,
    svelte({ ...options, production: true, side: "server" }),
  ],
});
const { ROUTES, renderRoute }: typeof import("../../www/prerender.ts") =
  await import(
    server.outputs.find((output) => output.kind === "entry-point")!.path
  );

const shellFile = path.join(OUTDIR, "index.html");
const shell = fs.readFileSync(shellFile, "utf8");
if (!shell.includes(APP_TARGET))
  throw new Error(`index.html has no ${APP_TARGET}`);

await Promise.all(
  ROUTES.map(async (route) => {
    const { head, body } = await renderRoute(route);
    const html = shell
      .replace("</head>", () => `${head}</head>`)
      .replace(APP_TARGET, () => `<div id="app">${body}</div>`);
    const file = path.join(OUTDIR, route.path, "index.html");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
  }),
);

for (const [name, data] of diffDataFiles()) {
  const file = path.join(OUTDIR, DIFF_DATA_PREFIX, name);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(data));
}

fs.writeFileSync(
  path.join(OUTDIR, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${ROUTES.map(
    (route) => `<url><loc>${SITE}${route.path}</loc></url>`,
  ).join("")}</urlset>\n`,
);

fs.cpSync(path.join(ROOT, "www/public"), OUTDIR, { recursive: true });

const seconds = ((performance.now() - start) / 1000).toFixed(2);
console.log(
  `${styleText("green", "✓")} Built build/ in ${seconds} s: ${ROUTES.length} pages, ${client.outputs.length} assets`,
);
