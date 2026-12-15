/**
 * The dev server: the site at each route, with hot updates, the
 * HighlightDiff preview's git data, and `www/public/` at the root, as the
 * build copies it. The Svelte plugin comes from `bunfig.toml`.
 */
import path from "node:path";
import index from "../../www/index.html";
import { ROUTES } from "../../www/routes.ts";
import { DIFF_DATA_PREFIX, diffData } from "./diff-data.ts";

const PUBLIC = path.resolve(import.meta.dirname, "../../www/public");

/** Read at startup: restart to serve a file added since. */
const publicFiles = Object.fromEntries(
  Array.from(new Bun.Glob("**/*").scanSync(PUBLIC), (file) => [
    `/${file.split(path.sep).join("/")}`,
    Bun.file(path.join(PUBLIC, file)),
  ]),
);

const server = Bun.serve({
  port: Number(process.env.PORT ?? 4321),
  development: { hmr: true, console: true },
  routes: {
    ...publicFiles,
    ...Object.fromEntries(ROUTES.map((route) => [route.path, index])),
    [`/${DIFF_DATA_PREFIX}/:name`]: (request) => {
      const data = diffData(request.params.name);
      return data === undefined
        ? new Response("Not found", { status: 404 })
        : Response.json(data);
    },
  },
  fetch: () => new Response("Not found", { status: 404 }),
});

console.log(`Site at ${server.url}`);
