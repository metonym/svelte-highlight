// @depends-on src/*.svelte
import { Glob } from "bun";
import { mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";

const root = join(import.meta.dir, "..");

// Imported by a computed name, or its types clash with the current Svelte's.
const svelteMin = "svelte-min";
const { compile } = await import(`${svelteMin}/compiler`);
// DiffFileList renders DiffFileListItem, which is internal.
const components = [...new Glob("*.svelte").scanSync(join(root, "src"))]
  .filter((name) => name !== "DiffFileListItem.svelte")
  .sort();

/** Bundles every component with the lowest Svelte `peerDependencies` allows. */
async function bundle(outdir: string) {
  const entry = join(outdir, "entry.js");
  await Bun.write(
    entry,
    [
      `export { render } from "svelte/server";`,
      `export { createDiffController } from "${root}/src/diff-controller.js";`,
      `export { default as language } from "${root}/src/languages/typescript.js";`,
      ...components.map(
        (name) =>
          `export { default as ${name.replace(".svelte", "")} } from "${root}/src/${name}";`,
      ),
    ].join("\n"),
  );
  await Bun.build({
    entrypoints: [entry],
    outdir,
    naming: "out.js",
    target: "bun",
    plugins: [
      {
        name: "svelte-min",
        setup(build) {
          build.onResolve({ filter: /^svelte($|\/)/ }, ({ path }) => ({
            path: Bun.resolveSync(path.replace("svelte", svelteMin), root),
          }));
          build.onLoad({ filter: /\.svelte$/ }, async ({ path }) => ({
            loader: "js",
            contents: compile(await Bun.file(path).text(), {
              filename: path,
              generate: "server",
            }).js.code,
          }));
        },
      },
    ],
  });
  return import(join(outdir, "out.js"));
}

describe("components render on the server with the lowest supported Svelte", () => {
  let outdir: string;
  let built: any;

  beforeAll(async () => {
    outdir = await mkdtemp(join(root, "node_modules/.ssr-"));
    built = await bundle(outdir);
  }, 30_000);
  afterAll(() => rm(outdir, { recursive: true }));

  test("svelte-min is the lowest version in peerDependencies", async () => {
    const { peerDependencies, devDependencies } = await Bun.file(
      join(root, "package.json"),
    ).json();
    expect(devDependencies["svelte-min"]).toBe(
      `npm:svelte@${peerDependencies.svelte.replace("^", "")}`,
    );
  });

  for (const name of components) {
    test(name, () => {
      for (const code of [undefined, null, "", 42, "const a = 1;"]) {
        const file = { path: "a.ts", before: "a", after: "b" };
        const props = {
          language: built.language,
          code,
          text: code,
          highlighted: "a",
          files: [{ ...file, name: "a.ts" }],
          diff: built.createDiffController(file),
        };
        const { body } = built.render(built[name.replace(".svelte", "")], {
          props,
        });
        expect(body).not.toMatch(/"[^"]*\bundefined\b[^"]*"/);
        // A `<pre>` shows the whitespace around its `<code>`.
        const html = body.replace(/<!--[^]*?-->/g, "");
        expect(html).not.toMatch(/<pre[^>]*>\s+<code|<\/code>\s+<\/pre>/);
      }
    });
  }
});
