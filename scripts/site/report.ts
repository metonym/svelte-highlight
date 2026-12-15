/**
 * The site build's terminal output: a line per finished step, a spinner
 * naming the steps still running, and a summary of what `build/` holds.
 */
import fs from "node:fs";
import path from "node:path";
import { styleText } from "node:util";

// The spinner rewrites its line, which only a terminal can show.
const TTY = process.stdout.isTTY;
const FRAMES = "⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏";
const LABEL_WIDTH = 15;
const DETAIL_WIDTH = 10;
const KB = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

const running = new Set<string>();
let frame = 0;
let timer: ReturnType<typeof setInterval> | undefined;

export const time = (ms: number) =>
  ms < 1000 ? `${Math.round(ms)} ms` : `${(ms / 1000).toFixed(1)} s`;

const kb = (bytes: number) => `${KB.format(bytes / 1000)} kB`;

function draw() {
  if (!TTY) return;
  const spinner = styleText("cyan", FRAMES[frame++ % FRAMES.length]!);
  const line = running.size ? `  ${spinner} ${[...running].join(", ")}…` : "";
  process.stdout.write(`\r\x1b[2K${line}`);
}

function print(line: string) {
  if (TTY) process.stdout.write("\r\x1b[2K");
  console.log(line);
  draw();
}

/** Runs `run` as a step, and prints its result's `detail` and time. */
export async function step<T>(
  label: string,
  run: () => Promise<T> | T,
  detail: (value: T) => string = () => "",
): Promise<T> {
  const start = performance.now();
  running.add(label);
  if (TTY) timer ??= setInterval(draw, 80);
  draw();
  let mark = styleText("red", "✗");
  let text = "";
  try {
    const value = await run();
    mark = styleText("green", "✓");
    text = detail(value);
    return value;
  } finally {
    running.delete(label);
    if (running.size === 0) {
      clearInterval(timer);
      timer = undefined;
    }
    const elapsed = styleText("dim", time(performance.now() - start));
    print(
      `  ${mark} ${label.padEnd(LABEL_WIDTH)} ${text.padEnd(DETAIL_WIDTH)} ${elapsed}`,
    );
  }
}

interface Group {
  label: string;
  files: number;
  size: number;
  gzip?: number;
}

/**
 * `outdir`'s files grouped by kind, with gzip sizes for what a page loads,
 * and the largest scripts, in aligned columns.
 */
export function summary(outdir: string) {
  const dim = (text: string) => styleText("dim", text);
  const groups: Record<string, Group> = {
    html: { label: "Pages", files: 0, size: 0, gzip: 0 },
    js: { label: "JavaScript", files: 0, size: 0, gzip: 0 },
    css: { label: "CSS", files: 0, size: 0, gzip: 0 },
    data: { label: "Diff data", files: 0, size: 0 },
    other: { label: "Other", files: 0, size: 0 },
  };
  const scripts: { name: string; size: number; gzip: number }[] = [];

  for (const file of new Bun.Glob("**/*").scanSync(outdir)) {
    const ext = path.extname(file).slice(1);
    const key = file.startsWith("diff-data/")
      ? "data"
      : ext in groups
        ? ext
        : "other";
    const group = groups[key]!;
    const bytes = fs.readFileSync(path.join(outdir, file));
    group.files++;
    group.size += bytes.length;
    if (group.gzip === undefined) continue;
    const gzip = Bun.gzipSync(bytes).length;
    group.gzip += gzip;
    if (key === "js") scripts.push({ name: file, size: bytes.length, gzip });
  }
  scripts.sort((a, b) => b.size - a.size);

  // The largest scripts go under the JavaScript row.
  const rows = Object.entries(groups)
    .filter(([, group]) => group.files > 0)
    .flatMap(([key, group]) => [
      { ...group, name: group.label, files: `${group.files}`, sub: false },
      ...(key === "js" ? scripts.slice(0, 3) : []).map((script, index) => ({
        name: `${index === 2 ? "└" : "├"} ${script.name}`,
        files: "",
        size: script.size,
        gzip: script.gzip,
        sub: true,
      })),
    ]);

  const name = Math.max(...rows.map((row) => row.name.length));
  const files = Math.max(...rows.map((row) => row.files.length));
  const size = Math.max(...rows.map((row) => kb(row.size).length));
  const lines = rows.map((row) => {
    const label = row.sub ? dim(row.name) : row.name;
    const gzip =
      row.gzip === undefined ? "" : `  ${dim("gzip")} ${kb(row.gzip)}`;
    return `  ${label.padEnd(name + label.length - row.name.length)}  ${row.files.padStart(files)}  ${kb(row.size).padStart(size)}${gzip}`;
  });
  return [styleText("bold", `${path.basename(outdir)}/`), ...lines].join("\n");
}
