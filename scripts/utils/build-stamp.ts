/**
 * Lets `scripts/index.ts` skip a build when its inputs and its outputs both
 * hash the same as after the last build. Delete the stamp to force one.
 */
import fs from "node:fs";
import path from "node:path";

const SCRIPTS = path.resolve(import.meta.dir, "..");
const ROOT = path.resolve(SCRIPTS, "..");
const STAMP = path.join(ROOT, "node_modules/.cache/svelte-highlight-lib.json");
const CODE = /\.[cm]?[jt]s$/;

/**
 * Everything the build writes. Relative to the working directory, as the
 * build's own paths are.
 */
const OUTPUTS = [
  "src/languages",
  "src/styles",
  "src/themes",
  "www/data",
  "SUPPORTED_LANGUAGES.md",
  "SUPPORTED_STYLES.md",
  "SUPPORTED_THEMES.md",
  "LICENSE.highlight.txt",
];

interface Stamp {
  inputs: string;
  outputs: string;
}

const sha256 = (data: string | Uint8Array) =>
  new Bun.CryptoHasher("sha256").update(data).digest("hex");

/** One hash of each file's name and content, or of its absence. */
function hashFiles(files: Iterable<string>, base: string) {
  const hasher = new Bun.CryptoHasher("sha256");
  for (const file of [...files].sort()) {
    const content = fs.existsSync(file) ? sha256(fs.readFileSync(file)) : "-";
    hasher.update(`${path.relative(base, file)}\0${content}\n`);
  }
  return hasher.digest("hex");
}

const isOutput = (file: string) =>
  OUTPUTS.some((output) => {
    const relative = path.relative(path.resolve(output), file);
    return !relative.startsWith("..") && !path.isAbsolute(relative);
  });

/** The `package.json` with a version above `file`, in its package's root. */
function packageJson(file: string) {
  for (let dir = path.dirname(file); ; dir = path.dirname(dir)) {
    const candidate = path.join(dir, "package.json");
    if (
      fs.existsSync(candidate) &&
      JSON.parse(fs.readFileSync(candidate, "utf8")).version
    ) {
      return candidate;
    }
    if (dir === path.dirname(dir))
      throw new Error(`No package.json above ${file}`);
  }
}

/**
 * The build's inputs: every file in `scripts/` (the code, and the grammars
 * and styles it reads), the repo modules it imports, the version of each
 * package it imports, the highlight.js files it reads, the lockfile, Bun,
 * and the working directory its paths resolve from. Undefined when an
 * import doesn't resolve.
 */
export function hashInputs(): string | undefined {
  try {
    const hljs = path.join(ROOT, "node_modules/highlight.js");
    const files = new Set([
      ...new Bun.Glob("**/*").scanSync({
        cwd: SCRIPTS,
        absolute: true,
        dot: true,
      }),
      // Read as files, not imported.
      ...new Bun.Glob("styles/**/*").scanSync({ cwd: hljs, absolute: true }),
      path.join(hljs, "LICENSE"),
      path.join(ROOT, "bun.lock"),
    ]);
    const transpiler = new Bun.Transpiler({ loader: "ts" });
    const queue = [path.join(SCRIPTS, "index.ts")];
    const seen = new Set(queue);
    for (const file of queue) {
      files.add(file);
      if (!CODE.test(file)) continue;
      const dir = path.dirname(file);
      for (const { path: specifier } of transpiler.scanImports(
        fs.readFileSync(file, "utf8"),
      )) {
        // The build writes these before it imports them.
        if (
          specifier.startsWith(".") &&
          isOutput(path.resolve(dir, specifier))
        ) {
          continue;
        }
        const resolved = Bun.resolveSync(specifier, dir);
        // `node:` and `bun` builtins.
        if (!path.isAbsolute(resolved)) continue;
        if (resolved.split(path.sep).includes("node_modules")) {
          files.add(packageJson(resolved));
        } else if (!seen.has(resolved)) {
          seen.add(resolved);
          queue.push(resolved);
        }
      }
    }
    return sha256(
      JSON.stringify([Bun.version, process.cwd(), hashFiles(files, ROOT)]),
    );
  } catch {
    return undefined;
  }
}

function hashOutputs() {
  const files = OUTPUTS.flatMap((output) =>
    fs.statSync(output, { throwIfNoEntry: false })?.isDirectory()
      ? [
          ...new Bun.Glob("**/*").scanSync({
            cwd: output,
            absolute: true,
            dot: true,
          }),
        ]
      : [path.resolve(output)],
  );
  return hashFiles(files, process.cwd());
}

/** Whether the last build had these inputs, and its outputs are intact. */
export function isUpToDate(inputs: string) {
  try {
    const stamp: Stamp = JSON.parse(fs.readFileSync(STAMP, "utf8"));
    return stamp.inputs === inputs && stamp.outputs === hashOutputs();
  } catch {
    return false;
  }
}

/** So a build that fails partway can't leave the last build's stamp. */
export function clearStamp() {
  fs.rmSync(STAMP, { force: true });
}

/** Records a finished build. A rename, so a cut-off write leaves no stamp. */
export function saveStamp(inputs: string) {
  const stamp: Stamp = { inputs, outputs: hashOutputs() };
  const tmp = `${STAMP}.${process.pid}`;
  fs.mkdirSync(path.dirname(STAMP), { recursive: true });
  fs.writeFileSync(tmp, JSON.stringify(stamp));
  fs.renameSync(tmp, STAMP);
}
