/**
 * The HighlightDiff preview's git data, as the JSON files it fetches from
 * `/diff-data/`: served by the dev server, and written by
 * `bun scripts/site/diff-data.ts <outdir>`, which the build runs.
 */
import fs from "node:fs";
import path from "node:path";
import {
  commitFiles,
  listCommits,
  RANGES,
  rangePatch,
} from "../../www/diff-data.ts";

export const DIFF_DATA_PREFIX = "diff-data";

const RANGE_FILE = /^range-(\d+)\.json$/;
const COMMIT_FILE = /^([0-9a-f]+)\.json$/;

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
export function diffDataFiles(): [string, unknown][] {
  const commits = listCommits();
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

if (import.meta.main) {
  const outdir = process.argv[2];
  if (!outdir) throw new Error("usage: bun scripts/site/diff-data.ts <outdir>");
  const files = diffDataFiles();
  fs.mkdirSync(path.join(outdir, DIFF_DATA_PREFIX), { recursive: true });
  for (const [name, data] of files) {
    fs.writeFileSync(
      path.join(outdir, DIFF_DATA_PREFIX, name),
      JSON.stringify(data),
    );
  }
  console.log(files.length);
}
