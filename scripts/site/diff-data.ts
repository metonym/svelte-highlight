/**
 * The HighlightDiff preview's git data, as the JSON files it fetches from
 * `/diff-data/`: served by the dev server, and written by
 * `bun scripts/site/diff-data.ts <outdir>`, which the build runs.
 *
 * The build copies the files from a cache when nothing they depend on has
 * changed since the last build.
 */
import fs from "node:fs";
import path from "node:path";
import {
  type CommitSummary,
  commitFiles,
  git,
  listCommits,
  RANGES,
  rangePatch,
} from "../../www/diff-data.ts";

export const DIFF_DATA_PREFIX = "diff-data";

const RANGE_FILE = /^range-(\d+)\.json$/;
const COMMIT_FILE = /^([0-9a-f]+)\.json$/;

const CACHE = path.resolve(
  import.meta.dirname,
  "../../node_modules/.cache/svelte-highlight-diff-data",
);
const MANIFEST = "manifest.json";

interface Manifest {
  key: string;
  /** Each file's SHA-256, to catch a cache that changed on disk. */
  files: Record<string, string>;
}

/** The data in file `name`, or `undefined` for a file there is none. */
export function diffData(name: string): unknown {
  if (name === "commits.json") return listCommits();
  const range = RANGE_FILE.exec(name);
  if (range) {
    const value = RANGES[Number(range[1])];
    return value === undefined
      ? undefined
      : { range: value, patch: rangePatch(value) };
  }
  const sha = COMMIT_FILE.exec(name)?.[1];
  if (sha && listCommits().some((commit) => commit.sha === sha)) {
    return commitFiles(sha);
  }
  return undefined;
}

/** Every file, by name. */
export function diffDataFiles(commits: CommitSummary[]): [string, unknown][] {
  return [
    ["commits.json", commits],
    ...RANGES.map((range, index): [string, unknown] => [
      `range-${index}.json`,
      { range, patch: rangePatch(range) },
    ]),
    ...commits.map((commit): [string, unknown] => [
      `${commit.sha}.json`,
      commitFiles(commit.sha),
    ]),
  ];
}

const sha256 = (data: string | Uint8Array) =>
  new Bun.CryptoHasher("sha256").update(data).digest("hex");

/**
 * A hash of all the files depend on: the commits and range ends as shas,
 * the code that reads them, and git's version and config, which shape its
 * diffs. Undefined when a range end doesn't resolve, as in a clone without
 * tags.
 */
function cacheKey(commits: CommitSummary[]) {
  try {
    return sha256(
      JSON.stringify([
        commits,
        git(["rev-parse", ...RANGES]),
        git(["version"]),
        git(["config", "--list"]),
        fs.readFileSync(
          path.resolve(import.meta.dirname, "../../www/diff-data.ts"),
          "utf8",
        ),
        fs.readFileSync(import.meta.filename, "utf8"),
      ]),
    );
  } catch {
    return undefined;
  }
}

/**
 * Copies the cached files for `key` into `dir`, and returns how many. Any
 * miss, read error or changed file returns undefined before it writes.
 */
function readCache(key: string, dir: string) {
  try {
    const manifest: Manifest = JSON.parse(
      fs.readFileSync(path.join(CACHE, MANIFEST), "utf8"),
    );
    if (manifest.key !== key) return undefined;
    const files = Object.entries(manifest.files).map(([name, hash]) => {
      const data = fs.readFileSync(path.join(CACHE, name));
      if (sha256(data) !== hash) throw new Error(`${name} changed`);
      return [name, data] as const;
    });
    for (const [name, data] of files) {
      fs.writeFileSync(path.join(dir, name), data);
    }
    return files.length;
  } catch {
    return undefined;
  }
}

/** Replaces the cache. The manifest goes last, so a partial write misses. */
function writeCache(key: string, files: [string, string][]) {
  const tmp = `${CACHE}-${process.pid}`;
  fs.rmSync(tmp, { recursive: true, force: true });
  fs.mkdirSync(tmp, { recursive: true });
  const manifest: Manifest = { key, files: {} };
  for (const [name, text] of files) {
    fs.writeFileSync(path.join(tmp, name), text);
    manifest.files[name] = sha256(text);
  }
  fs.writeFileSync(path.join(tmp, MANIFEST), JSON.stringify(manifest));
  fs.rmSync(CACHE, { recursive: true, force: true });
  fs.renameSync(tmp, CACHE);
}

if (import.meta.main) {
  const outdir = process.argv[2];
  if (!outdir) throw new Error("usage: bun scripts/site/diff-data.ts <outdir>");
  const dir = path.join(outdir, DIFF_DATA_PREFIX);
  fs.mkdirSync(dir, { recursive: true });
  const commits = listCommits();
  const key = cacheKey(commits);
  const cached = key === undefined ? undefined : readCache(key, dir);
  if (cached === undefined) {
    const files = diffDataFiles(commits).map(
      ([name, data]): [string, string] => [name, JSON.stringify(data)],
    );
    for (const [name, text] of files) {
      fs.writeFileSync(path.join(dir, name), text);
    }
    if (key !== undefined) {
      try {
        writeCache(key, files);
      } catch (error) {
        // The build has its files; only the next one is slower.
        console.warn(`Could not cache the diff data: ${error}`);
      }
    }
    console.log(`${files.length} files`);
  } else {
    console.log(`${cached} cached`);
  }
}
