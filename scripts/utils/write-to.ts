import { MULTIPLE_NEWLINES, TRAILING_NEWLINES } from "./regexes.ts";

export async function writeTo(file: string, source: string) {
  const content = file.endsWith(".md")
    ? source.replace(MULTIPLE_NEWLINES, "\n\n").replace(TRAILING_NEWLINES, "\n")
    : source;

  await Bun.write(file, content);
}
