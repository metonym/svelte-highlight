import path from "node:path";
import { $, Glob } from "bun";

for await (const file of new Glob("examples/*/package.json").scan()) {
  await $`cd ${path.dirname(file)} && bun update && bun prune && bun dedupe`;
}
