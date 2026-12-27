// @depends-on src/MarkdownStream.svelte src/HighlightStream.svelte
import { render } from "svelte/server";
import "./svelte-server.ts";

const { default: MarkdownStream } =
  await import("../src/MarkdownStream.svelte");

describe("MarkdownStream SSR", () => {
  it("server-renders two fences and one prose block, with no undefined in the markup", () => {
    const text = [
      "Here is some intro text.",
      "",
      "```ts",
      "const a: number = 1;",
      "```",
      "",
      "```py",
      'print("hi")',
      "```",
    ].join("\n");

    const { body } = render(MarkdownStream, {
      props: { text, done: true },
    });

    const preCount = (body.match(/<pre/g) ?? []).length;
    expect(preCount).toBe(2);
    expect(body).toContain("shl-md-text");
    expect(body).toContain("Here is some intro text.");
    expect(body).not.toContain("undefined");
  });

  it("highlights a fence whose language the resolver returns directly", async () => {
    const { default: typescript } =
      await import("../src/languages/typescript.js");

    const { body } = render(MarkdownStream, {
      props: {
        text: "```ts\nconst a = 1;\n```\n",
        done: true,
        // The splitter passes the fence's language by its full name.
        resolveLanguage: (lang: string | undefined) =>
          lang === "typescript" ? typescript : undefined,
      },
    });

    expect(body).toContain('<span class="hljs-keyword">const</span>');
  });

  it("renders a fence as plain text while an async resolver loads", () => {
    const { body } = render(MarkdownStream, {
      props: { text: "```ts\nconst a = 1;\n```\n", done: true },
    });

    expect(body).toContain("const a = 1;");
    expect(body).not.toContain("hljs-keyword");
  });
});
