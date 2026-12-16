import { join } from "node:path";

const dir = join(import.meta.dir, "dist");
Bun.serve({
  port: Number(process.argv[2]),
  async fetch(req) {
    const path = new URL(req.url).pathname;
    const file = Bun.file(
      join(dir, path === "/host.html" ? "host.html" : path),
    );
    return (await file.exists())
      ? new Response(file)
      : new Response("", { status: 404 });
  },
});
