import { version as hljsVersion } from "highlight.js/package.json" with { type: "json" };

export const createMarkdown = (
  type: "Languages" | "Styles" | "Themes",
  len: number,
  customCount: number,
) => {
  const noun = type.toLowerCase();
  const customNoun = type === "Languages" ? "grammars" : noun;
  const summary = `> ${len} ${noun}: ${
    len - customCount
  } exported from highlight.js@${hljsVersion}, ${customCount} custom ${customNoun} added by svelte-highlight`;

  return `# Supported ${type}

${summary}

`;
};
