// Bundles src/load-language.js and imports the output from a temp directory.
// @depends-on src/load-language.js
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRegistry, registerAll } from "../src/engine.js";
import { LanguageLoadError, loadLanguage } from "../src/load-language.js";

describe("loadLanguage", () => {
  it("loads a known language", async () => {
    const language = await loadLanguage("typescript");
    expect(language.name).toBe("typescript");
    expect(Array.isArray(language.register.states)).toBe(true);
  });

  it("rejects an unknown language", async () => {
    // @ts-expect-error — intentionally invalid name
    const promise = loadLanguage("not-a-language");
    await expect(promise).rejects.toThrow(/Unknown language/);
    await expect(promise).rejects.toBeInstanceOf(LanguageLoadError);
    await promise.catch((error) => {
      expect(error.language).toBe("not-a-language");
    });
  });

  it("loads a grammar after Bun bundles it", async () => {
    const outdir = fs.mkdtempSync(path.join(os.tmpdir(), "load-language-"));
    try {
      const build = await Bun.build({
        entrypoints: [path.join(import.meta.dir, "../src/load-language.js")],
        outdir,
        target: "bun",
        splitting: true,
        throw: true,
      });
      const entry = build.outputs.find((o) => o.kind === "entry-point")!;
      const bundled: typeof import("../src/load-language.js") = await import(
        entry.path
      );
      const language = await bundled.loadLanguage("typescript");
      expect(language.name).toBe("typescript");
    } finally {
      fs.rmSync(outdir, { recursive: true, force: true });
    }
  });

  it("round-trips through ensureRegistered/registerAll with its dependencies", async () => {
    const registry = createRegistry();

    const astro = await loadLanguage("astro");
    registerAll(registry, astro);

    expect(registry.get("astro")).toBeTruthy();
    expect(registry.get("html")).toBeTruthy();
    expect(registry.get("typescript")).toBeTruthy();
    expect(registry.get("css")).toBeTruthy();
    expect(registry.get("javascript")).toBeTruthy();
  });
});
