import patchedJava from "../scripts/hljs-patches/java.js";
import java from "../src/languages/java.js";
import { matchesHljs } from "./_hljs-parity.ts";

// scripts/hljs-patches/java.js: `const` (stock spelled it "const ").
const expectMatchesHljs = matchesHljs(patchedJava.register, java);

describe("java grammar patch", () => {
  it("styles the reserved word const as a keyword", () => {
    const html = expectMatchesHljs("const int x = 1;");
    expect(html).toContain('<span class="hljs-keyword">const</span>');
  });

  it("keeps neighbouring modifiers and declarations unchanged", () => {
    const html = expectMatchesHljs(
      "public static final int MAX = 10;\nrecord Point(int x, int y) {}",
    );
    expect(html).toContain(
      '<span class="hljs-keyword">static</span> <span class="hljs-keyword">final</span>',
    );
    expect(html).toContain(
      '<span class="hljs-keyword">record</span> <span class="hljs-title class_">Point</span>',
    );
  });
});
