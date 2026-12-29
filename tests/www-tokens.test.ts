// @reads www/**/*.{css,svelte}
import { Glob } from "bun";
import { join } from "node:path";

const root = join(import.meta.dir, "..");

test("the site uses only variables Carbon defines", async () => {
  const carbon = await Bun.file(
    join(root, "node_modules/carbon-components-svelte/css/all.css"),
  ).text();
  const defined = new Set(carbon.match(/--cds-[\w-]+(?=\s*:)/g));

  const unknown = new Set<string>();
  const files = [...new Glob("www/**/*.{css,svelte}").scanSync(root)];
  await Promise.all(
    files.map(async (file) => {
      const source = await Bun.file(join(root, file)).text();
      for (const [name] of source.matchAll(/(?<=var\()--cds-[\w-]+/g)) {
        if (!defined.has(name)) unknown.add(`${file} ${name}`);
      }
    }),
  );
  expect([...unknown]).toEqual([]);
});
