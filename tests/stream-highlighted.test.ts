import { createCompletedHtmlBuffer } from "../src/stream-highlighted.js";

describe("createCompletedHtmlBuffer", () => {
  it("appends completed lines with newline separators", () => {
    const buf = createCompletedHtmlBuffer();
    buf.appendLines(["a", "b"]);
    buf.appendLines(["c"]);
    expect(buf.toString()).toBe("a\nb\nc");
    expect(buf.lineCount).toBe(3);
  });

  it("reset clears the buffer", () => {
    const buf = createCompletedHtmlBuffer();
    buf.appendLines(["x"]);
    buf.reset();
    expect(buf.toString()).toBe("");
    expect(buf.lineCount).toBe(0);
    buf.appendLines(["y"]);
    expect(buf.toString()).toBe("y");
  });
});
