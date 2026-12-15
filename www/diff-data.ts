// Reads this repo's git history at build time, for the HighlightDiff
// preview's real-data section.

import { execFileSync } from "node:child_process";

const MAX_FILE_BYTES = 400 * 1024;
const MAX_COMMIT_BYTES = 8 * 1024 * 1024;
const NUMSTAT_LINE = /^(\d+|-)\t/;
// Each commit ships its full before and after files, so every one adds to
// the build's time and output size.
const RECENT_COMMITS = 6;

export function git(args: string[]) {
  return execFileSync("git", args, {
    encoding: "utf8",
    maxBuffer: 256 * 1024 * 1024,
  });
}

export interface CommitSummary {
  sha: string;
  title: string;
  author: string;
  date: string;
  additions: number;
  deletions: number;
  files: number;
  /** Why this commit is in the list, if it was picked on purpose. */
  label?: string;
}

export interface CommitFile {
  path: string;
  oldPath: string;
  status: "modified" | "added" | "deleted" | "renamed";
  before: string;
  after: string;
  /** Set when the file was left out. */
  skipped?: string;
}

interface Change {
  path: string;
  oldPath: string;
  status: CommitFile["status"];
  binary: boolean;
}

interface Commit {
  summary: Omit<CommitSummary, "label">;
  changes: Change[];
}

// A commit never changes, so the dev server can keep these.
const commitCache = new Map<string, Commit>();

/**
 * Each commit's summary and changed files, from one `git log` for all of
 * them: a few `git show` calls per commit spawned about 250 processes.
 */
function readLog(shas: string[]): Commit[] {
  const missing = shas.filter((sha) => !commitCache.has(sha));
  if (missing.length > 0) {
    const out = git([
      "log",
      "--no-walk=unsorted",
      "-M",
      "--raw",
      "--numstat",
      "--format=%x01%H%x00%s%x00%an%x00%as",
      ...missing,
    ]);
    for (const entry of out.split("\x01").slice(1)) {
      const [header = "", ...lines] = entry.split("\n");
      const [sha = "", title = "", author = "", date = ""] = header.split("\0");
      const raw = lines.filter((line) => line.startsWith(":"));
      const numstat = lines.filter((line) => NUMSTAT_LINE.test(line));
      let additions = 0;
      let deletions = 0;
      for (const line of numstat) {
        const [added, removed] = line.split("\t");
        additions += Number(added) || 0;
        deletions += Number(removed) || 0;
      }
      const changes = raw.map((line, i): Change => {
        // ":<mode> <mode> <oid> <oid> <code>\t<path>[\t<new path>]"
        const [meta = "", first = "", second] = line.split("\t");
        const code = meta.split(" ")[4] ?? "";
        const status: CommitFile["status"] =
          code[0] === "A"
            ? "added"
            : code[0] === "D"
              ? "deleted"
              : code[0] === "R"
                ? "renamed"
                : "modified";
        const binary = numstat[i]?.startsWith("-\t-\t") ?? false;
        return { path: second ?? first, oldPath: first, status, binary };
      });
      commitCache.set(sha, {
        summary: {
          sha,
          title,
          author,
          date,
          additions,
          deletions,
          files: numstat.length,
        },
        changes,
      });
    }
  }
  return shas.flatMap((sha) => {
    const commit = commitCache.get(sha);
    return commit ? [commit] : [];
  });
}

/**
 * Recent commits, plus a few picked for being hard. Empty when the build
 * has no git or no history (a shallow clone has one commit).
 */
export function listCommits(): CommitSummary[] {
  try {
    return readCommits();
  } catch {
    return [];
  }
}

function readCommits(): CommitSummary[] {
  const picks: Array<[string, string[]]> = [
    [
      "Lockfile change",
      ["log", "-n1", "--no-merges", "--format=%H", "--", "bun.lock"],
    ],
    [
      "Engine rewrite with renames",
      ["log", "-n1", "--format=%H", "--grep=replace highlight.js runtime"],
    ],
    [
      "Largest recent refactor",
      ["log", "-n1", "--format=%H", "--grep=shrink generated grammars"],
    ],
  ];
  // Enough to fill RECENT_COMMITS when the featured commits are recent too.
  const recent = git([
    "log",
    `-n${RECENT_COMMITS + picks.length}`,
    "--no-merges",
    "--format=%H",
  ])
    .trim()
    .split("\n");
  if (recent.length < 2) return [];
  const featured = picks.flatMap(([label, args]) => {
    const sha = git(args).trim();
    // A shallow clone may have the commit but not its parent.
    if (sha && blob(`${sha}^:package.json`) === null) return [];
    return sha ? [{ sha, label }] : [];
  });
  const seen = new Set(featured.map((c) => c.sha));
  const shas = [
    ...featured.map((c) => c.sha),
    ...recent.filter((sha) => sha && !seen.has(sha)).slice(0, RECENT_COMMITS),
  ];
  const labels = new Map(featured.map((c) => [c.sha, c.label]));
  return readLog(shas).map(({ summary }) => {
    const label = labels.get(summary.sha);
    return label ? { ...summary, label } : summary;
  });
}

function blob(spec: string) {
  try {
    return git(["show", spec]);
  } catch {
    return null;
  }
}

/**
 * The text of each `<rev>:<path>` spec, or null where git has none. One
 * `git cat-file --batch` reads them all: a `git show` per file spawned
 * about 1,000 processes for the preview's commits.
 */
function blobs(specs: string[]): (string | null)[] {
  if (specs.length === 0) return [];
  const out = execFileSync("git", ["cat-file", "--batch"], {
    input: `${specs.join("\n")}\n`,
    maxBuffer: 256 * 1024 * 1024,
  });
  const texts: (string | null)[] = [];
  let at = 0;
  for (let i = 0; i < specs.length; i++) {
    const end = out.indexOf(0x0a, at);
    // "<oid> <type> <size>", or "<spec> missing" (or "ambiguous").
    const [, type, size] = out.toString("utf8", at, end).split(" ");
    at = end + 1;
    if (size === undefined) {
      texts.push(null);
      continue;
    }
    const bytes = Number(size);
    texts.push(type === "blob" ? out.toString("utf8", at, at + bytes) : null);
    at += bytes + 1;
  }
  return texts;
}

/** Full before/after text of every text file a commit changed. */
export function commitFiles(sha: string): CommitFile[] {
  const files: CommitFile[] = [];
  let total = 0;
  const changes = readLog([sha])[0]?.changes ?? [];
  const specs: string[] = [];
  for (const { path, oldPath, status, binary } of changes) {
    if (binary) continue;
    if (status !== "added") specs.push(`${sha}^:${oldPath}`);
    if (status !== "deleted") specs.push(`${sha}:${path}`);
  }
  const texts = blobs(specs);
  let next = 0;
  for (const { path, oldPath, status, binary } of changes) {
    const base: CommitFile = { path, oldPath, status, before: "", after: "" };
    if (binary) {
      files.push({ ...base, skipped: "binary" });
      continue;
    }
    const before = status === "added" ? "" : (texts[next++] ?? null);
    const after = status === "deleted" ? "" : (texts[next++] ?? null);
    if (before === null || after === null) {
      files.push({ ...base, skipped: "unreadable" });
      continue;
    }
    const size = before.length + after.length;
    if (before.length > MAX_FILE_BYTES || after.length > MAX_FILE_BYTES) {
      files.push({
        ...base,
        skipped: `too large (${Math.round(size / 1024)} KB)`,
      });
      continue;
    }
    if (total + size > MAX_COMMIT_BYTES) {
      files.push({ ...base, skipped: "commit size limit" });
      continue;
    }
    total += size;
    files.push({ ...base, before, after });
  }
  return files;
}

/** Release ranges in this repo, sized like large real PRs. */
export const RANGES = [
  "v7.22.0..v7.23.1",
  "v7.21.0..v7.23.1",
  "v7.20.0..v7.23.1",
];

/** The unified patch for a range, or "" without that history. */
export function rangePatch(range: string) {
  try {
    return git(["diff", "-M", "--no-color", range]);
  } catch {
    return "";
  }
}
