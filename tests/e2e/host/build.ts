import { readdirSync } from "node:fs";
import { rm, unlink } from "node:fs/promises";
import { basename, dirname, join, resolve } from "node:path";
import { svelte } from "svelte-bun";

const root = resolve(import.meta.dir, "../../..");
const e2e = join(root, "tests/e2e");
const names = readdirSync(e2e)
  .filter((f) => f.endsWith(".test.svelte"))
  .map((f) => f.slice(0, -".test.svelte".length));

// host.ts imports every fixture lazily from this module, written here so the
// list can't go stale. fixtures.d.ts types it for bun check.
const FIXTURES = /^virtual:e2e-fixtures$/;
const fixtureList: Bun.BunPlugin = {
  name: "e2e-fixtures",
  setup(build) {
    build.onResolve({ filter: FIXTURES }, (args) => ({
      path: args.path,
      namespace: "e2e-fixtures",
    }));
    build.onLoad({ filter: FIXTURES, namespace: "e2e-fixtures" }, () => ({
      contents: `export const fixtures = {\n${names
        .map(
          (n) =>
            `  ${JSON.stringify(n)}: () => import(${JSON.stringify(join(e2e, `${n}.test.svelte`))}),`,
        )
        .join("\n")}\n};\n`,
      loader: "js",
    }));
  },
};

const PACKAGE = /^svelte-highlight(\/.*)?$/;
const alias: Bun.BunPlugin = {
  name: "svelte-highlight-src",
  setup(build) {
    build.onResolve({ filter: PACKAGE }, (args) => ({
      path: Bun.resolveSync(
        `./src${args.path.slice("svelte-highlight".length)}`,
        root,
      ),
    }));
  },
};

// Bun hoists the CSS of every lazy chunk into the host page's stylesheet, so
// a fixture's global CSS (themes/base.css) would style every test. Vite adds
// it when the fixture loads, so inject it then, marked for ct.ts to see.
const CSS = /\.css$/;
const fixtureCss: Bun.BunPlugin = {
  name: "fixture-css",
  setup(build) {
    build.onResolve({ filter: CSS }, (args) =>
      args.importer.endsWith(".test.svelte")
        ? {
            path: PACKAGE.test(args.path)
              ? Bun.resolveSync(
                  `./src${args.path.slice("svelte-highlight".length)}`,
                  root,
                )
              : Bun.resolveSync(args.path, dirname(args.importer)),
            namespace: "fixture-css",
          }
        : undefined,
    );
    build.onLoad({ filter: CSS, namespace: "fixture-css" }, async (args) => ({
      contents: `const style = document.createElement("style");
style.dataset.fixtureCss = "";
style.textContent = ${JSON.stringify(await Bun.file(args.path).text())};
document.head.append(style);`,
      loader: "js",
    }));
  },
};

// Bun leaves template-literal import() unbundled; Vite expands it into a glob.
const langs = readdirSync(join(root, "src/languages"))
  .filter((f) => f.endsWith(".js") && f !== "index.js")
  .map((f) => f.slice(0, -3));
const LOAD_LANGUAGE = /src\/load-language\.js$/;
const lazyLanguages: Bun.BunPlugin = {
  name: "lazy-languages",
  setup(build) {
    build.onLoad({ filter: LOAD_LANGUAGE }, async (args) => {
      const map = `const __langs = {${langs
        .map((n) => `${JSON.stringify(n)}: () => import("./languages/${n}.js")`)
        .join(",")}};\n`;
      const src = (await Bun.file(args.path).text()).replace(
        "import(`./languages/${name}.js`)",
        "__langs[name]()",
      );
      return { contents: map + src, loader: "js" };
    });
  },
};

const dist = join(import.meta.dir, "dist");
await rm(dist, { recursive: true, force: true });
const out = await Bun.build({
  entrypoints: [join(import.meta.dir, "host.html")],
  outdir: dist,
  splitting: true,
  // Tests route chunks by Vite-style names, such as highlight-cascade-<hash>.js.
  naming: { chunk: "[name]-[hash].[ext]" },
  plugins: [fixtureList, fixtureCss, alias, lazyLanguages, svelte()],
});
if (!out.success) {
  console.error(out.logs);
  process.exit(1);
}

// Bun names a shared chunk after the entry (host-<hash>.js); Vite names it
// after its module. Tests route the resolver chunk as highlight-cascade-*.js,
// so give the shared chunk that holds only that module the Vite name.
const SOURCE_MODULE = /^\/\/ src\/([\w-]+)\.js$/gm;
const files = await Promise.all(
  out.outputs.map(async (o) => ({
    file: basename(o.path),
    path: o.path,
    text: await o.text(),
  })),
);
const renames = new Map<string, string>();
for (const { file, text } of files) {
  if (!file.startsWith("host-") || !file.endsWith(".js")) continue;
  const modules = [...text.matchAll(SOURCE_MODULE)];
  if (modules.length === 1 && modules[0]![1] === "highlight-cascade")
    renames.set(file, file.replace("host-", "highlight-cascade-"));
}
if (renames.size !== 1)
  throw new Error(`expected one highlight-cascade chunk, got ${renames.size}`);
await Promise.all(
  files.map(async ({ file, path, text }) => {
    let next = text;
    for (const [from, to] of renames) next = next.replaceAll(from, to);
    const renamed = renames.get(file);
    if (renamed) await unlink(path);
    if (renamed || next !== text)
      await Bun.write(join(dist, renamed ?? file), next);
  }),
);
