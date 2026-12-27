// @reads src/*.svelte
import { Glob } from "bun";
import path from "node:path";
import { compile, parse } from "svelte/compiler";

const src = path.join(import.meta.dir, "../src");
const components = [...new Glob("*.svelte").scanSync(src)].sort();

const read = (name: string) => Bun.file(path.join(src, name)).text();

/** Handlers set on an element that also spreads props. */
function handlersBesideSpread(source: string) {
  const handlers = new Set<string>();
  JSON.stringify(parse(source, { modern: true }).fragment, (_, node) => {
    const attributes: any[] = node?.attributes ?? [];
    if (attributes.some(({ type }) => type === "SpreadAttribute")) {
      for (const { name } of attributes) {
        if (/^on[a-z]/.test(name)) handlers.add(name);
      }
    }
    return typeof node === "bigint" ? null : node;
  });
  return handlers;
}

describe("components compile in runes mode", () => {
  for (const name of components) {
    it(name, async () => {
      const source = await read(name);
      for (const generate of ["client", "server"] as const) {
        const { warnings } = compile(source, {
          filename: name,
          generate,
          runes: true,
        });
        expect(warnings.map((warning) => warning.message)).toEqual([]);
      }
    });
  }
});

describe("component props (see CONTRIBUTING.md, Component API)", () => {
  for (const name of components) {
    it(name, async () => {
      const source = await read(name);
      expect(source).not.toMatch(/\$bindable\(\s*[^)\s]/);

      const props = source.match(/\{([^}]*)\}\s*=\s*\$props\(\)/)?.[1] ?? "";
      for (const handler of handlersBesideSpread(source)) {
        expect(props).toMatch(new RegExp(`\\b${handler}\\b`));
      }
    });
  }
});
