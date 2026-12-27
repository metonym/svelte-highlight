import cssRegister from "highlight.js/lib/languages/css";
import javascriptRegister from "highlight.js/lib/languages/javascript";

/** @type {import("highlight.js").LanguageFn} */
function register(hljs) {
  hljs.registerLanguage("css", cssRegister);
  hljs.registerLanguage("javascript", javascriptRegister);

  const regex = hljs.regex;
  const TagNameRe = regex.concat(
    /[\p{L}_]/u,
    regex.optional(/[\p{L}0-9_.-]*:/u),
    /[\p{L}0-9_.-]*/u,
  );
  const HtmlIdentRe = /[\p{L}0-9._:-]+/u;
  const HtmlEntities = {
    className: "symbol",
    begin: /&[a-z]+;|&#[0-9]+;|&#x[a-f0-9]+;/,
  };
  const TagInternals = {
    endsWithParent: true,
    illegal: /</,
    relevance: 0,
    contains: [
      {
        className: "attr",
        begin: HtmlIdentRe,
        relevance: 0,
      },
      {
        begin: /=\s*/,
        relevance: 0,
        contains: [
          {
            className: "string",
            endsParent: true,
            variants: [
              {
                begin: /"/,
                end: /"/,
                contains: [HtmlEntities],
              },
              {
                begin: /'/,
                end: /'/,
                contains: [HtmlEntities],
              },
              { begin: /[^\s"'=<>`]+/ },
            ],
          },
        ],
      },
    ],
  };

  /**
   * @param {string} name
   * @param {string[]} [subLanguage]
   */
  const rawTextTag = (name, subLanguage) => ({
    className: "tag",
    begin: new RegExp(`<${name}(?=\\s|>)`),
    end: />/,
    keywords: { name },
    contains: [TagInternals],
    starts: {
      end: new RegExp(`</${name}>`),
      returnEnd: true,
      ...(subLanguage && { subLanguage }),
    },
  });

  return {
    name: "HTML",
    aliases: ["htm"],
    case_insensitive: true,
    unicodeRegex: true,
    contains: [
      {
        className: "meta",
        begin: /<!DOCTYPE/i,
        end: />/,
        relevance: 10,
      },
      // `<![CDATA[ ... ]]>` is opaque markup, not a tag: treat it like a
      // comment so its contents (which may contain `<` or `&`) aren't
      // mistaken for the start of a tag or entity.
      hljs.COMMENT(/<!\[CDATA\[/, /\]\]>/, { relevance: 10 }),
      hljs.COMMENT(/<!--/, /-->/, { relevance: 10 }),
      HtmlEntities,
      rawTextTag("style", ["css"]),
      rawTextTag("script", ["javascript"]),
      // `<textarea>`/`<title>` are raw-text elements: their content is not
      // markup, so a literal `<` inside must not be parsed as a tag start.
      rawTextTag("textarea"),
      rawTextTag("title"),
      {
        className: "tag",
        begin: regex.concat(
          /</,
          regex.lookahead(
            regex.concat(TagNameRe, regex.either(/\/>/, />/, /\s/)),
          ),
        ),
        end: /\/?>/,
        contains: [
          {
            className: "name",
            begin: TagNameRe,
            relevance: 0,
            starts: TagInternals,
          },
        ],
      },
      {
        className: "tag",
        begin: regex.concat(
          /<\//,
          regex.lookahead(regex.concat(TagNameRe, />/)),
        ),
        contains: [
          {
            className: "name",
            begin: TagNameRe,
            relevance: 0,
          },
          {
            begin: />/,
            relevance: 0,
            endsParent: true,
          },
        ],
      },
    ],
  };
}

export const html = { name: "html", register };
export default html;
