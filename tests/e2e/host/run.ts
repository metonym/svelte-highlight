// `bun test:e2e [statius test flags] [files]`: builds the host page, then
// runs the e2e files on statius. With no files, it runs every one.
import { Glob } from "bun";
import { join, relative, resolve } from "node:path";

const here = import.meta.dir;
const root = resolve(here, "../../..");
const args = process.argv.slice(2);
const hasFiles = args.some((arg) => arg.endsWith(".test.ts"));
const files = hasFiles
  ? []
  : [...new Glob("tests/e2e/*.test.ts").scanSync(root)].toSorted();

const build = Bun.spawnSync(["bun", join(here, "build.ts")], {
  stdio: ["inherit", "inherit", "inherit"],
});
if (build.exitCode !== 0) process.exit(build.exitCode);

const port = 4796;
const test = Bun.spawnSync(
  [
    "bunx",
    "statius",
    "test",
    "--base-url",
    `http://localhost:${port}`,
    "--serve",
    `bun ${relative(root, join(here, "serve.ts"))} {port}`,
    "--preload",
    `./${relative(root, join(here, "preload.ts"))}`,
    ...args,
    ...files,
  ],
  { cwd: root, stdio: ["inherit", "inherit", "inherit"] },
);
process.exit(test.exitCode ?? 1);
