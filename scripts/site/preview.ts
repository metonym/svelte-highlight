/** Serves `build/` as the static host does: `/<route>` from its `index.html`. */
import fs from "node:fs";
import path from "node:path";

const BUILD = path.resolve(import.meta.dirname, "../../build");

const isFile = (file: string) =>
  fs.statSync(file, { throwIfNoEntry: false })?.isFile() ?? false;

const server = Bun.serve({
  port: Number(process.env.PORT ?? 4321),
  fetch(request) {
    const file = path.join(
      BUILD,
      decodeURIComponent(new URL(request.url).pathname),
    );
    const found = file.startsWith(BUILD)
      ? [file, path.join(file, "index.html")].find(isFile)
      : undefined;
    return found
      ? new Response(Bun.file(found))
      : new Response("Not found", { status: 404 });
  },
});

console.log(`build/ at ${server.url}`);
