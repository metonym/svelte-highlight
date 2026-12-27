import * as languages from "../src/languages";

test("Languages", () => {
  const languageNames = Object.keys(languages);

  // @ts-expect-error: the module has no default export
  expect(languages.default).toBeUndefined();
  expect(languageNames.length).toEqual(381);
  expect(languageNames).toMatchSnapshot();
});
