import { $ } from "bun";
import { buildDetectIndex } from "./build-detect-index.ts";
import { buildAliases, buildLanguages } from "./build-languages.ts";
import { buildStyles } from "./build-styles.ts";
import { buildThemes } from "./build-themes.ts";
import { convertGrammars } from "./convert-grammars.ts";
import {
  clearStamp,
  hashInputs,
  isUpToDate,
  saveStamp,
} from "./utils/build-stamp.ts";

const inputs = hashInputs();
if (inputs && isUpToDate(inputs)) {
  console.log("Library build is up to date; skipping.");
  process.exit(0);
}
clearStamp();

await $`rm -rf www/data; mkdir www/data`;

// Styles/themes are independent of the languages -> grammars -> aliases chain.
const stylesChain = buildStyles().then(({ themeInputs }) =>
  buildThemes(themeInputs),
);
await buildLanguages();
await convertGrammars();
await Promise.all([buildAliases(), buildDetectIndex()]);
await stylesChain;
if (inputs) saveStamp(inputs);
