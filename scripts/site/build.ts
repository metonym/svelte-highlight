/**
 * Builds the site into `build/` with Bun.
 *
 * - The client bundle starts from `www/index.html`. carbon-preprocess-svelte
 *   prunes Carbon's CSS to what the site renders.
 * - A server build of `www/prerender.ts` renders each route into its own
 *   `index.html`, which the client hydrates.
 * - The HighlightDiff preview's git data, the sitemap and `www/public/`
 *   are written next to the pages.
 *
 * The bundles and the git data build at the same time.
 */
import fs from "node:fs";
import path from "node:path";
import { styleText } from "node:util";
import type { BunPlugin } from "bun";
import { optimizeCarbonBun } from "carbon-preprocess-svelte";
import { svelte } from "svelte-bun";
import type { Route } from "../../www/routes.ts";
import { step, summary, time } from "./report.ts";
import { options, ROOT } from "./svelte.ts";

const SITE = "https://svhe.onrender.com";
const OUTDIR = path.join(ROOT, "build");
const SERVER_OUTDIR = path.join(
  ROOT,
  "node_modules/.cache/svelte-highlight-site",
);
const APP_TARGET = '<div id="app"></div>';

const FILE_CSS = "www/data/scoped-styles.css";

/**
 * The server build renders markup only. CSS loads as text: a side-effect
 * import is a dead string, and a `with { type: "text" }` import still works.
 */
const cssAsText: BunPlugin = {
  name: "css-as-text",
  setup(build) {
    build.onLoad({ filter: /\.css$/ }, async ({ path }) =>
      // Imported `with { type: "file" }` for its URL. onLoad can't see the
      // import attribute, so this file falls through to Bun's own loader.
      path.endsWith(FILE_CSS)
        ? undefined
        : { contents: await Bun.file(path).text(), loader: "text" },
    );
  },
};

const start = performance.now();
process.env.SITE_BUILD_TIME ??= new Date().toLocaleString();
fs.rmSync(OUTDIR, { recursive: true, force: true });
fs.rmSync(SERVER_OUTDIR, { recursive: true, force: true });
console.log(styleText("bold", "Building the site"));

// As under Astro, only the CSS is pruned. optimizeComponents reprints a
// script's `<\/script>` escape as `</script>`, which ends the script early.
const carbon = optimizeCarbonBun({
  root: ROOT,
  optimizeComponents: false,
  optimizeCss: { silent: true },
});

const outputs = (build: Bun.BuildOutput) => `${build.outputs.length} files`;

const client = step(
  "Client bundle",
  async () => {
    const build = await Bun.build({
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
    await carbon.pruneBuild(build);
    return build;
  },
  outputs,
);

const server = step(
  "Server bundle",
  () =>
    Bun.build({
      entrypoints: [path.join(ROOT, "www/prerender.ts")],
      root: ROOT,
      outdir: SERVER_OUTDIR,
      target: "bun",
      splitting: true,
      metafile: true,
      // Matches the client's, so a file import's URL is the same in both.
      naming: { asset: "_assets/[name]-[hash].[ext]" },
      plugins: [
        cssAsText,
        svelte({ ...options, production: true, side: "server" }),
      ],
    }),
  outputs,
);

// A subprocess, so its synchronous git calls don't block the bundles.
const diffData = step(
  "Git diff data",
  async () => {
    const child = Bun.spawn(
      ["bun", path.join(import.meta.dirname, "diff-data.ts"), OUTDIR],
      { stdout: "pipe", stderr: "inherit" },
    );
    const detail = await new Response(child.stdout).text();
    if ((await child.exited) !== 0) throw new Error("diff-data.ts failed");
    return detail.trim();
  },
  (detail) => detail,
);

const [clientBuild, built] = await Promise.all([client, server]);

/**
 * Each route's page chunk and the chunks it imports, as `modulepreload`
 * links. Without them the browser finds the page code only after the
 * entry runs `route.load()`, then its imports one level at a time.
 */
function pagePreloads() {
  const sourceOf = new Map<string, string>();
  for (const [file, output] of Object.entries(built.metafile!.outputs)) {
    if (output.entryPoint) sourceOf.set(path.basename(file), output.entryPoint);
  }
  const clientOutputs = clientBuild.metafile!.outputs;
  const chunkOf = new Map<string, string>();
  for (const [file, output] of Object.entries(clientOutputs)) {
    if (output.entryPoint && file.endsWith(".js"))
      chunkOf.set(output.entryPoint, file);
  }
  const inShell = new Set(
    Array.from(shell.matchAll(/href="\/(_assets\/[^"]+\.js)"/g), (m) => m[1]),
  );
  const cache = new Map<string, string>();
  return (route: Route) => {
    // The server bundle keeps `load` as `() => import("../chunk-….js")`.
    const chunk = /import\("([^"]+)"\)/.exec(String(route.load))?.[1];
    const source = chunk && sourceOf.get(path.basename(chunk));
    const page = source && chunkOf.get(source);
    if (!page) throw new Error(`No client chunk for ${route.path}`);
    let links = cache.get(page);
    if (links === undefined) {
      const files = new Set<string>();
      const visit = (file: string) => {
        const name = file.replace(/^\.\//, "");
        if (files.has(name) || inShell.has(name)) return;
        files.add(name);
        for (const dep of clientOutputs[file]?.imports ?? []) {
          if (dep.kind === "import-statement") visit(dep.path);
        }
      };
      visit(page);
      links = Array.from(
        files,
        (name) => `<link rel="modulepreload" crossorigin href="/${name}">`,
      ).join("");
      cache.set(page, links);
    }
    return links;
  };
}

const { ROUTES, renderRoute }: typeof import("../../www/prerender.ts") =
  await import(
    built.outputs.find((output) => output.kind === "entry-point")!.path
  );

const shellFile = path.join(OUTDIR, "index.html");
const shell = fs.readFileSync(shellFile, "utf8");
if (!shell.includes(APP_TARGET))
  throw new Error(`index.html has no ${APP_TARGET}`);
const preloads = pagePreloads();

await step(
  "Prerender",
  () =>
    Promise.all(
      ROUTES.map(async (route) => {
        const { head, body } = await renderRoute(route);
        const html = shell
          .replace("</head>", () => `${preloads(route)}${head}</head>`)
          .replace(APP_TARGET, () => `<div id="app">${body}</div>`);
        const file = path.join(OUTDIR, route.path, "index.html");
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, html);
      }),
    ),
  (pages) => `${pages.length} pages`,
);

fs.writeFileSync(
  path.join(OUTDIR, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${ROUTES.map(
    (route) => `<url><loc>${SITE}${route.path}</loc></url>`,
  ).join("")}</urlset>\n`,
);

fs.cpSync(path.join(ROOT, "www/public"), OUTDIR, { recursive: true });

await diffData;

console.log(`\n${summary(OUTDIR)}\n`);
console.log(
  `${styleText("green", "✓")} Built build/ in ${time(performance.now() - start)}`,
);
