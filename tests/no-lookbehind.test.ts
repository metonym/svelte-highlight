// @reads scripts/custom-languages/*.js src/*.js src/*.svelte
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

// Lookbehind assertions ((?<=...) / (?<!...)) throw a SyntaxError at RegExp
// *compile* time on Safari < 16.4 and other older engines, meaning
// hljs.registerLanguage for the offending grammar crashes the page at
// registration rather than merely mis-highlighting. highlight.js core
// avoids lookbehind for exactly this reason, so custom grammars must too.
// In `src/`, a regex literal stops the whole module from loading.
const SOURCE = /\.(js|svelte)$/;

const files = ["scripts/custom-languages", "src"].flatMap((dir) =>
  readdirSync(path.join(__dirname, "..", dir))
    .filter((file) => SOURCE.test(file))
    .map((file) => `${dir}/${file}`),
);

test("there are files to check", () => {
  expect(files.length).toBeGreaterThan(0);
});

test.each(files)("%s does not use regex lookbehind", (file) => {
  const source = readFileSync(path.join(__dirname, "..", file), "utf8");

  expect(source).not.toContain("(?<=");
  expect(source).not.toContain("(?<!");
});
