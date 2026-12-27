/**
 * Feeds `text` to `onChunk` in random pieces on an interval, in place of a
 * real backend. Returns stop(), with pause() and resume().
 * @param {string} text
 * @param {{
 *   onChunk: (chunk: string) => void;
 *   onDone?: () => void;
 *   intervalMs?: number;
 *   minChunk?: number;
 *   maxChunk?: number;
 * }} options
 * @returns {(() => void) & { pause(): void; resume(): void }}
 */
export function simulateStream(
  text,
  { onChunk, onDone, intervalMs = 35, minChunk = 1, maxChunk = 4 },
) {
  let i = 0;
  let paused = false;

  const id = setInterval(() => {
    if (paused) return;
    if (i >= text.length) {
      clearInterval(id);
      onDone?.();
      return;
    }

    const size =
      minChunk + Math.floor(Math.random() * (maxChunk - minChunk + 1));
    onChunk(text.slice(i, i + size));
    i += size;
  }, intervalMs);

  const stop = () => clearInterval(id);
  stop.pause = () => {
    paused = true;
  };
  stop.resume = () => {
    paused = false;
  };
  return stop;
}

// A line that may still become a fence.
const FENCE_CANDIDATE_LINE_RE = /^ {0,3}[`~]/;
// A longer line streams even without its newline.
const MAX_HELD_LINE_LENGTH = 80;

/**
 * Holds back a last line that may still become a fence opener, so its
 * backticks never flash as text. Call flush() when the stream ends.
 * @param {(chunk: string) => void} onFlush
 * @returns {((chunk: string) => void) & { flush(): void }}
 */
export function createFenceAwareAppender(onFlush) {
  /** @type {string} */
  let buffer = "";

  const release = () => {
    if (buffer === "") return;
    onFlush(buffer);
    buffer = "";
  };

  /** @param {string} chunk */
  const onChunk = (chunk) => {
    buffer += chunk;

    let newlineIndex = buffer.indexOf("\n");
    while (newlineIndex !== -1) {
      onFlush(buffer.slice(0, newlineIndex + 1));
      buffer = buffer.slice(newlineIndex + 1);
      newlineIndex = buffer.indexOf("\n");
    }

    if (
      buffer.length > MAX_HELD_LINE_LENGTH ||
      !FENCE_CANDIDATE_LINE_RE.test(buffer)
    ) {
      release();
    }
  };

  onChunk.flush = release;
  return onChunk;
}

/** Markdown with one fence by language name and one by alias. */
export const fenceSample = `Here's a helper that adds two numbers:

\`\`\`javascript
function add(a, b) {
  return a + b;
}
\`\`\`

And a typed version, using the \`ts\` alias:

\`\`\`ts
function add(a: number, b: number): number {
  return a + b;
}
\`\`\`

Let me know if you'd like more examples!`;
