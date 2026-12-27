/** HighlightStream's non-virtualized repaint loop and regenerate(). */
import { group, task } from "ostia";
import { extendLines } from "../src/engine.js";
import javascript from "../src/languages/javascript.js";
import { createCompletedHtmlBuffer } from "../src/stream-highlighted.js";
import {
  createStreamHighlighter,
  SEAL_CHUNK_LINES,
} from "../src/stream-highlighter.js";
import { regenerate } from "../src/stream-regenerate.js";
import {
  buildSealedChunkHtml,
  pushSealedChunk,
} from "../src/stream-sealed-chunks.js";
import { buildRegistry, getCorpus, sizedSlice } from "./_shared.ts";

const registry = await buildRegistry();
const corpus = await getCorpus();
const LANGUAGE = "javascript";
const CHUNK_SIZE = 24;
const code = sizedSlice(corpus.javascript, 100_000);

function streamRepaint() {
  const stream = createStreamHighlighter();
  let state;
  for (
    let end = CHUNK_SIZE;
    end < code.length + CHUNK_SIZE;
    end += CHUNK_SIZE
  ) {
    state = stream.update(code.slice(0, end), javascript);
  }
  return state;
}

group(
  `HighlightStream repaint loop: ${(code.length / 1024).toFixed(0)} KB ${LANGUAGE}, ${CHUNK_SIZE} B chunks`,
  () => {
    task("one repaint per chunk", streamRepaint);
  },
);

// Tail rewrites; each task alternates two endings on one long-lived stream.
const corpusLines = sizedSlice(corpus.javascript, 400_000)
  .split("\n")
  .map((line) => `${line}\n`);

function createRegenerateStream(fedCode: string) {
  const session = registry.createSession(LANGUAGE);
  session.append(fedCode);
  const result = extendLines(session.events(), [], "");
  const completedHtml = createCompletedHtmlBuffer();
  completedHtml.appendLines(result.completedLines);
  let sealedChunks: string[] = [];
  let unsealedLines = result.completedLines;
  let sealedLineCount = 0;
  while (unsealedLines.length >= SEAL_CHUNK_LINES) {
    sealedChunks = pushSealedChunk(
      sealedChunks,
      buildSealedChunkHtml(
        unsealedLines.slice(0, SEAL_CHUNK_LINES),
        sealedLineCount,
      ),
    );
    sealedLineCount += SEAL_CHUNK_LINES;
    unsealedLines = unsealedLines.slice(SEAL_CHUNK_LINES);
  }
  return { session, fedCode, sealedChunks, completedHtml };
}

function regenerateTask(lineCount: number, tailLines: number) {
  const headLines = corpusLines.slice(0, lineCount - tailLines);
  const endings = [
    [...headLines, ...corpusLines.slice(lineCount - tailLines, lineCount)],
    [...headLines, ...corpusLines.slice(lineCount, lineCount + tailLines)],
  ].map((lines) => lines.join(""));
  const stream = createRegenerateStream(endings[0] as string);
  let count = 0;
  return () => {
    count++;
    const next = endings[count % 2] as string;
    const result = regenerate({
      session: stream.session,
      fedCode: stream.fedCode,
      code: next,
      sealedChunks: stream.sealedChunks,
      completedHtml: stream.completedHtml,
      chunkLines: SEAL_CHUNK_LINES,
    });
    stream.fedCode = next;
    stream.sealedChunks = result.sealedChunks;
    return { ...result, completed: stream.completedHtml.toString() };
  };
}

group(`HighlightStream regenerate: ${LANGUAGE}`, () => {
  task("2,000 lines, last 10% rewritten", regenerateTask(2_000, 200));
  task("8,000 lines, last 200 lines rewritten", regenerateTask(8_000, 200));
});
