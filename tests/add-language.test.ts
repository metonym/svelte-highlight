// @depends-on scripts/add-language.ts
// @reads scripts/build-languages.ts tests/differential-corpus.ts
// @reads tests/syntax-forms.ts www/routes.ts www/preview/snippet-loaders.ts
import { cp, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const root = join(import.meta.dir, "..");

test("add-language finds every place it edits", async () => {
  const dir = await mkdtemp(join(tmpdir(), "add-language-"));
  try {
    const files = [
      "scripts/build-languages.ts",
      "tests/differential-corpus.ts",
      "tests/languages.test.ts",
      "tests/syntax-forms.ts",
      "www/routes.ts",
      "www/preview/snippet-loaders.ts",
    ];
    await Promise.all(
      files.map((file) => cp(join(root, file), join(dir, file))),
    );
    const run = Bun.spawnSync(
      ["bun", join(root, "scripts/add-language.ts"), "new-lang", "New Lang"],
      { cwd: dir },
    );
    expect(run.stderr.toString()).toBe("");
    expect(run.exitCode).toBe(0);

    const { SYNTAX_FORMS } = await import(join(dir, "tests/syntax-forms.ts"));
    expect(SYNTAX_FORMS["new-lang"]).toBeDefined();
  } finally {
    await rm(dir, { recursive: true });
  }
});
