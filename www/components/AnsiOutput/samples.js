// `\x1b` helper; keeps raw escapes out of markup.
export const ESC = "\x1b";
/** @param {...(number)} codes */
export const sgr = (...codes) => `${ESC}[${codes.join(";")}m`;
export const R = sgr(0);

export const buildLog = [
  `${sgr(1, 32)}$${R} npm run build`,
  "",
  `${sgr(36)}vite v7.3.3${R} ${sgr(2)}building for production...${R}`,
  `${sgr(32)}✓${R} 42 modules transformed.`,
  `dist/index.html              ${sgr(2)}0.46 kB${R} ${sgr(33)}│ gzip:  0.30 kB${R}`,
  `dist/assets/index-a1b2c3.js  ${sgr(2)}143.21 kB${R} ${sgr(33)}│ gzip: 46.12 kB${R}`,
  `${sgr(1, 32)}✓ built in 2.58s${R}`,
].join("\n");

export const gitDiff = [
  `${sgr(1)}diff --git a/src/ansi.js b/src/ansi.js${R}`,
  `${sgr(36)}@@ -1,4 +1,9 @@${R}`,
  " export function parseAnsi(text) {",
  `${sgr(32)}+  if (!text) return [];${R}`,
  `${sgr(32)}+  const segments = [];${R}`,
  `${sgr(31)}-  // TODO: implement${R}`,
  "   return segments;",
  " }",
].join("\n");

export const testLog = [
  `${sgr(1)}RUN${R}  ${sgr(2)}v2.1.0 /svelte-highlight${R}`,
  "",
  ` ${sgr(42, 30)} PASS ${R} tests/ansi.test.ts ${sgr(2)}(17 tests)${R}`,
  ` ${sgr(41, 37)} FAIL ${R} tests/parser.test.ts ${sgr(2)}(1 failed)${R}`,
  `   ${sgr(31)}×${R} malformed input is dropped, not thrown`,
  "",
  ` ${sgr(1)}Test Files${R}  ${sgr(32)}1 passed${R} ${sgr(31)}1 failed${R} ${sgr(2)}(2)${R}`,
  ` ${sgr(1)}     Tests${R}  ${sgr(32)}16 passed${R} ${sgr(31)}1 failed${R} ${sgr(2)}(17)${R}`,
  ` ${sgr(1)}  Duration${R}  ${sgr(2)}312ms${R}`,
].join("\n");
