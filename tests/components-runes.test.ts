// @reads src/*.svelte
import { Glob } from "bun";
import path from "node:path";
import { compile } from "svelte/compiler";

const src = path.join(import.meta.dir, "../src");
const components = [...new Glob("*.svelte").scanSync(src)].sort();

describe("components compile in runes mode", () => {
  for (const name of components) {
    it(name, async () => {
      const source = await Bun.file(path.join(src, name)).text();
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
