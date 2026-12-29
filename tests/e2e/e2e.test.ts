import { expect, test } from "./host/ct.ts";
import * as styles from "../../src/styles/index.js";
import * as palettes from "../../src/themes/index.js";
import AnsiOutputContrast from "./AnsiOutput.contrast.test.svelte";
import AnsiOutputLink from "./AnsiOutput.link.test.svelte";
import AnsiOutputStreaming from "./AnsiOutput.streaming.test.svelte";
import AnsiOutput from "./AnsiOutput.test.svelte";
import CodeToolbar from "./CodeToolbar.test.svelte";
import CodeWindow from "./CodeWindow.test.svelte";
import CopyButtonAbsolute from "./CopyButton.absolute.test.svelte";
import CopyButtonAsyncCopy from "./CopyButton.asyncCopy.test.svelte";
import CopyButtonCustomCopy from "./CopyButton.customCopy.test.svelte";
import CopyButton from "./CopyButton.test.svelte";
import CopyButtonTransform from "./CopyButton.transform.test.svelte";
import CreateEditor from "./createEditor.test.svelte";
import DiffFileList from "./DiffFileList.test.svelte";
import DiffViewSlots from "./DiffView.slots.test.svelte";
import FileTabs from "./FileTabs.test.svelte";
import HighlightCssHighlightsColors from "./Highlight.cssHighlights.colors.test.svelte";
import HighlightCssHighlightsLazy from "./Highlight.cssHighlights.lazy.test.svelte";
import HighlightCssHighlights from "./Highlight.cssHighlights.test.svelte";
import HighlightCssHighlightsTwoInstances from "./Highlight.cssHighlights.twoInstances.test.svelte";
import HighlightDispatchOnce from "./Highlight.dispatchOnce.test.svelte";
import HighlightEmptyCode from "./Highlight.emptyCode.test.svelte";
import HighlightEvents from "./Highlight.events.test.svelte";
import Highlight from "./Highlight.test.svelte";
import HighlightWrap from "./Highlight.wrap.test.svelte";
import HighlightActionClassConvention from "./HighlightAction.classConvention.test.svelte";
import HighlightActionEvents from "./HighlightAction.events.test.svelte";
import HighlightActionOmittedCode from "./HighlightAction.omittedCode.test.svelte";
import HighlightActionRegisterThrows from "./HighlightAction.registerThrows.test.svelte";
import HighlightAction from "./HighlightAction.test.svelte";
import HighlightAll from "./HighlightAll.test.svelte";
import PaintHighlights from "./PaintHighlights.test.svelte";
import HighlightElement from "./HighlightElement.test.svelte";
import HighlightAutoDispatchOnce from "./HighlightAuto.dispatchOnce.test.svelte";
import HighlightAutoEmptyCode from "./HighlightAuto.emptyCode.test.svelte";
import HighlightAutoEvents from "./HighlightAuto.events.test.svelte";
import HighlightAutoLanguageRestriction from "./HighlightAuto.languageRestriction.test.svelte";
import HighlightAutoNoCandidate from "./HighlightAuto.noCandidate.test.svelte";
import HighlightAutoSecondBest from "./HighlightAuto.secondBest.test.svelte";
import HighlightAuto from "./HighlightAuto.test.svelte";
import HighlightAutoLazyDispatchOnce from "./HighlightAutoLazy.dispatchOnce.test.svelte";
import HighlightAutoLazyStaleRace from "./HighlightAutoLazy.staleRace.test.svelte";
import HighlightAutoLazy from "./HighlightAutoLazy.test.svelte";
import HighlightDiff from "./HighlightDiff.test.svelte";
import HighlightEditableBinding from "./HighlightEditable.binding.test.svelte";
import HighlightEditableCssHighlightsColors from "./HighlightEditable.cssHighlights.colors.test.svelte";
import HighlightEditableCssHighlightsLazy from "./HighlightEditable.cssHighlights.lazy.test.svelte";
import HighlightEditableCssHighlights from "./HighlightEditable.cssHighlights.test.svelte";
import HighlightEditableLanguageSwap from "./HighlightEditable.languageSwap.test.svelte";
import HighlightEditable from "./HighlightEditable.test.svelte";
import HighlightSearch from "./HighlightSearch.test.svelte";
import HighlightStreamMidLineHighlight from "./HighlightStream.midLineHighlight.test.svelte";
import HighlightStreamRegenerate from "./HighlightStream.regenerate.test.svelte";
import HighlightStreamSealing from "./HighlightStream.sealing.test.svelte";
import HighlightStreamStability from "./HighlightStream.stability.test.svelte";
import HighlightStreamTemplateLiteral from "./HighlightStream.templateLiteral.test.svelte";
import EditablePrerendered from "./Editable.prerendered.test.svelte";
import HighlightStream from "./HighlightStream.test.svelte";
import HighlightStreamVirtualize from "./HighlightStream.virtualize.test.svelte";
import HighlightStyleDedupe from "./HighlightStyle.dedupe.test.svelte";
import HighlightStyleEmptyScopeClass from "./HighlightStyle.emptyScopeClass.test.svelte";
import HighlightStyleNonce from "./HighlightStyle.nonce.test.svelte";
import HighlightStyleNoTheme from "./HighlightStyle.noTheme.test.svelte";
import HighlightStyleThemeSwitch from "./HighlightStyle.themeSwitch.test.svelte";
import HighlightSvelteDispatchOnce from "./HighlightSvelte.dispatchOnce.test.svelte";
import HighlightSvelteEmptyCode from "./HighlightSvelte.emptyCode.test.svelte";
import HighlightSvelteEvents from "./HighlightSvelte.events.test.svelte";
import HighlightVirtualLarge from "./HighlightVirtual.large.test.svelte";
import HighlightVirtual from "./HighlightVirtual.test.svelte";
import LangTagCopyButton from "./LangTag.copyButton.test.svelte";
import LangTag from "./LangTag.test.svelte";
import LineNumbersCssVariables from "./LineNumbers.cssVariables.test.svelte";
import LineNumbersCustomStartingLine from "./LineNumbers.customStartingLine.test.svelte";
import LineNumbersFocusLines from "./LineNumbers.focusLines.test.svelte";
import LineNumbersGutterOverflow from "./LineNumbers.gutterOverflow.test.svelte";
import LineNumbersHideBorder from "./LineNumbers.hideBorder.test.svelte";
import LineNumbersLangtag from "./LineNumbers.langtag.test.svelte";
import LineNumbersLineStates from "./LineNumbers.lineStates.test.svelte";
import LineNumbersLinesInput from "./LineNumbers.linesInput.test.svelte";
import LineNumbersMultilineSpan from "./LineNumbers.multilineSpan.test.svelte";
import LineNumbersRtl from "./LineNumbers.rtl.test.svelte";
import LineNumbers from "./LineNumbers.test.svelte";
import LineNumbersWrapLines from "./LineNumbers.wrapLines.test.svelte";
import MarkdownStream from "./MarkdownStream.test.svelte";
import ScopedStyle from "./ScopedStyle.test.svelte";
import SvelteHighlight from "./SvelteHighlight.test.svelte";
import Typewriter from "./Typewriter.test.svelte";

const withoutComments = (html: string) => html.replace(/<!--.*?-->/gs, "");

test.use({ viewport: { width: 1200, height: 600 } });

test("Scoped styles - two themes coexist without bleed", async ({
  mount,
  page,
}) => {
  await mount(ScopedStyle);

  const keywordA = page.locator(".theme-a .hljs-keyword").first();
  const keywordB = page.locator(".theme-b .hljs-keyword").first();

  await expect(keywordA).toHaveText("const");
  await expect(keywordB).toHaveText("const");

  // a11y-dark keyword is #dcc6e0; github keyword is #d73a49.
  await expect(keywordA).toHaveCSS("color", "rgb(220, 198, 224)");
  await expect(keywordB).toHaveCSS("color", "rgb(215, 58, 73)");
});

test("HighlightStyle - recomputes scope class when theme changes at runtime", async ({
  mount,
  page,
}) => {
  await mount(HighlightStyleThemeSwitch);

  const scopeA = await page.getByTestId("a-scope").textContent();
  const scopeBeforeSwitch = await page.getByTestId("b-scope").textContent();
  expect(scopeA).toBe(scopeBeforeSwitch);

  await page.getByTestId("switch-theme").click();

  const scopeAfterSwitch = await page.getByTestId("b-scope").textContent();
  expect(scopeAfterSwitch).not.toBe(scopeA);

  const a = page.getByTestId("a").locator(".hljs").first();
  const b = page.getByTestId("b").locator(".hljs").first();

  // a11y-dark background is #2b2b2b; github background is #ffffff.
  await expect(a).toHaveCSS("background-color", "rgb(43, 43, 43)");
  await expect(b).toHaveCSS("background-color", "rgb(255, 255, 255)");
});

test("HighlightStyle - applies the light-dark() @supports override for a light/dark palette pair", async ({
  mount,
  page,
}) => {
  await mount(HighlightStyleThemeSwitch);

  const pair = page.getByTestId("palette-pair").locator(".hljs").first();

  // atom-one-dark background is #282c34, resolved via light-dark() under
  // mode="dark" — Chromium supports light-dark(), so the @supports override
  // applies and matches the same value dualPaletteStyle would have resolved
  // pre-fallback, not the plain light baseline (#fafafa) inlined as a
  // fallback for unsupporting browsers.
  await expect(pair).toHaveCSS("background-color", "rgb(40, 44, 52)");
});

test("HighlightStyle - dedupes head injection for instances sharing a theme", async ({
  mount,
  page,
}) => {
  const component = await mount(HighlightStyleDedupe);

  await expect(page.locator("style")).toHaveCount(1);

  await component.unmount();

  await expect(page.locator("style")).toHaveCount(0);
});

test("HighlightStyle - attaches a CSP nonce to the injected <style> tag", async ({
  mount,
  page,
}) => {
  await mount(HighlightStyleNonce);

  await expect(page.locator("style[nonce='test-nonce']")).toHaveCount(1);
});

test("HighlightStyle - renders nothing when no theme is provided", async ({
  mount,
  page,
}) => {
  await mount(HighlightStyleNoTheme);

  const headText = await page
    .locator("head")
    .evaluate((head) => head.textContent ?? "");
  expect(headText).not.toContain("undefined");
  await expect(page.locator("style")).toHaveCount(0);
});

test("HighlightStyle - falls back to the auto-hash when scopeClass is an empty string", async ({
  mount,
  page,
}) => {
  await mount(HighlightStyleEmptyScopeClass);

  const wrapper = page.getByTestId("wrapper");
  const scopeClass = await wrapper.getAttribute("class");
  expect(scopeClass).not.toBe("");
  expect(scopeClass).not.toBeNull();

  await expect(page.locator(".hljs-keyword").first()).toHaveCSS(
    "color",
    "rgb(220, 198, 224)",
  );
});

test("CodeToolbar - renders a language badge and title", async ({
  mount,
  page,
}) => {
  await mount(CodeToolbar);

  const badge = page.locator('[data-language="typescript"]');
  await expect(badge).toBeVisible();
  await expect(badge).toHaveText("typescript");

  const title = page.locator('[title="app.ts"]');
  await expect(title).toHaveText("app.ts");
});

test("CodeToolbar - stays pinned to the top while its container scrolls", async ({
  mount,
  page,
}) => {
  await mount(CodeToolbar);

  const toolbar = page.getByRole("toolbar");
  // Transparent would let the scrolled code show through the pinned bar.
  await expect(toolbar).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  const before = await toolbar.boundingBox();
  expect(before).not.toBeNull();

  await expect(page.getByText("line0")).toBeInViewport();

  const container = page.getByTestId("scroll-container");
  await container.evaluate((el) => {
    el.scrollTop = el.scrollHeight;
  });

  const after = await toolbar.boundingBox();
  expect(after).not.toBeNull();
  expect(Math.abs((after?.y ?? 0) - (before?.y ?? 0))).toBeLessThan(2);

  await expect(page.getByText("line0")).not.toBeInViewport();
  await expect(page.getByText("line199")).toBeInViewport();
});

test("CodeToolbar - takes the theme's colors and lays CopyButton out inline", async ({
  mount,
  page,
}) => {
  await mount(CodeToolbar);

  // atom-one-dark's `.hljs` background and text color.
  const toolbar = page.getByRole("toolbar");
  await expect(toolbar).toHaveCSS("background-color", "rgb(40, 44, 52)");
  await expect(toolbar).toHaveCSS("color", "rgb(171, 178, 191)");

  // No `absolute={false}` in the fixture: the toolbar makes it the default.
  await expect(page.getByRole("button", { name: "Copy" })).toHaveCSS(
    "position",
    "static",
  );
});

test("CodeToolbar - WrapToggle flips aria-pressed and the bound wrap", async ({
  mount,
  page,
}) => {
  await mount(CodeToolbar);

  const codeLine = page.locator("table pre").first();
  await expect(codeLine).toHaveCSS("white-space", "pre");

  const wrapButton = page.getByRole("button", { name: "Wrap" });
  await wrapButton.click();

  await expect(wrapButton).toHaveAttribute("aria-pressed", "true");
  await expect(wrapButton).toHaveAttribute("aria-label", "Wrap");
  await expect(codeLine).toHaveCSS("white-space", "pre-wrap");
});

test("CodeToolbar - ToolbarButton forwards clicks and matches the built-in buttons", async ({
  mount,
  page,
}) => {
  await mount(CodeToolbar);

  const download = page.getByRole("button", { name: "Download" });
  await download.click();
  await expect(page.getByTestId("downloads")).toHaveText("1");
  await expect(download).toHaveAttribute("title", "Download");
  await expect(download).not.toHaveAttribute("aria-pressed");

  const link = page.getByRole("link", { name: "Docs" });
  await expect(link).toHaveAttribute("href", "#docs");

  // Same size, shape and resting color as WrapToggle and CopyButton.
  await page.mouse.move(0, 0);
  await page.locator("body").focus();
  const wrap = page.getByRole("button", { name: "Wrap" });
  const copy = page.getByRole("button", { name: "Copy" });
  const properties = ["height", "border-radius", "color"];
  const expected = await wrap.evaluate(
    (el, props) => props.map((p) => getComputedStyle(el).getPropertyValue(p)),
    properties,
  );
  await Promise.all(
    [download, link, copy].flatMap((button) =>
      properties.map((property, i) =>
        expect(button).toHaveCSS(property, expected[i] ?? ""),
      ),
    ),
  );
});

test("CodeToolbar - CopyButton inside it copies the code", async ({
  mount,
  page,
  browserName,
}) => {
  test.skip(
    browserName !== "chromium",
    "Clipboard permissions are Chromium-only",
  );

  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);

  await mount(CodeToolbar);

  await page.getByRole("button", { name: "Copy" }).click();

  const clipboard = await page.evaluate(() => navigator.clipboard.readText());
  const expected = Array.from(
    { length: 200 },
    (_, i) => `const line${i} = ${i};`,
  ).join("\n");
  expect(clipboard).toBe(expected);
});

test("CodeWindow - renders each variant wrapping a Highlight", async ({
  mount,
  page,
}) => {
  await mount(CodeWindow);

  const macos = page.getByTestId("macos");
  const terminal = page.getByTestId("terminal");
  const plain = page.getByTestId("plain");

  // The slotted code block is rendered inside each window.
  await expect(macos.locator(".hljs-title")).toHaveText("add");
  await expect(terminal.locator(".hljs-title")).toHaveText("add");
  await expect(plain.locator(".hljs-title")).toHaveText("add");

  // Titles are shown in every variant's title bar.
  await expect(macos.locator(".title")).toHaveText("example.ts");
  await expect(terminal.locator(".title")).toHaveText("bash");
  await expect(plain.locator(".title")).toHaveText("plain.ts");

  // macOS shows three traffic-light dots; other variants do not.
  await expect(macos.locator(".dot")).toHaveCount(3);
  await expect(terminal.locator(".dot")).toHaveCount(0);
  await expect(plain.locator(".dot")).toHaveCount(0);

  // Terminal shows a prompt; macOS and plain do not.
  await expect(terminal.locator(".prompt")).toBeVisible();
  await expect(macos.locator(".prompt")).toHaveCount(0);
  await expect(plain.locator(".prompt")).toHaveCount(0);
});

/**
 * How far each element's text box sticks out of the element's own box.
 * Text outside the box is clipped by `overflow: hidden`.
 */
function textOverflow(els: Element[]) {
  return els.map((el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    const text = range.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    // To a tenth of a pixel: WebKit's layout can leave the text 0.01px
    // past its box, while a clipped descender is whole pixels.
    return (
      Math.round(Math.max(box.top - text.top, text.bottom - box.bottom) * 10) /
      10
    );
  });
}

// Many CSS resets set this, and the docs site does too.
const TIGHT_LINE_HEIGHT = "body { line-height: 1 }";

test("CodeWindow - title keeps its descenders when the page sets line-height: 1", async ({
  mount,
  page,
}) => {
  await page.addStyleTag({ content: TIGHT_LINE_HEIGHT });
  await mount(CodeWindow);

  const overflow = await page.locator(".title").evaluateAll(textOverflow);
  expect(overflow.length).toBeGreaterThan(0);
  for (const px of overflow) expect(px).toBeLessThanOrEqual(0);
});

test("CodeWindow - truncated title carries a native tooltip", async ({
  mount,
  page,
}) => {
  await mount(CodeWindow);

  const macos = page.getByTestId("macos");
  const terminal = page.getByTestId("terminal");
  const plain = page.getByTestId("plain");

  await expect(macos.locator(".title")).toHaveAttribute("title", "example.ts");
  await expect(terminal.locator(".title")).toHaveAttribute("title", "bash");
  await expect(plain.locator(".title")).toHaveAttribute("title", "plain.ts");
});

test("CodeWindow - long title never overlaps the leading chrome at narrow widths", async ({
  mount,
  page,
}) => {
  await mount(CodeWindow);

  const narrowMacos = page.getByTestId("narrow-macos");
  const narrowTerminal = page.getByTestId("narrow-terminal");

  const pairs = [
    [narrowMacos, ".dots"],
    [narrowTerminal, ".prompt"],
  ] as const;

  const boxes = await Promise.all(
    pairs.map(([window, leadSelector]) =>
      Promise.all([
        window.locator(leadSelector).boundingBox(),
        window.locator(".title").boundingBox(),
      ]),
    ),
  );

  for (const [leadBox, titleBox] of boxes) {
    if (!leadBox || !titleBox) {
      throw new Error("expected bounding boxes for lead chrome and title");
    }

    expect(titleBox.x).toBeGreaterThanOrEqual(leadBox.x + leadBox.width);
  }
});

test("CodeWindow - titlebar slot renders custom content in the title bar", async ({
  mount,
  page,
}) => {
  await mount(CodeWindow);

  const withToolbar = page.getByTestId("with-toolbar");
  const toolbarSlot = withToolbar.getByTestId("toolbar-slot");

  await expect(toolbarSlot).toBeVisible();

  const titlebarBox = await withToolbar.locator(".titlebar").boundingBox();
  const toolbarBox = await toolbarSlot.boundingBox();

  if (!titlebarBox || !toolbarBox) {
    throw new Error("expected bounding boxes for titlebar and slot content");
  }

  expect(toolbarBox.y).toBeGreaterThanOrEqual(titlebarBox.y);
  expect(toolbarBox.y + toolbarBox.height).toBeLessThanOrEqual(
    titlebarBox.y + titlebarBox.height,
  );
});

test("AnsiOutput - renders styled spans inside a terminal window", async ({
  mount,
  page,
}) => {
  await mount(AnsiOutput);

  const ansi = page.getByTestId("ansi");
  await expect(ansi).toBeVisible();

  // Bold + green prompt: the "$" run is bold and green.
  const prompt = ansi.locator("span.bold").first();
  await expect(prompt).toHaveText("$");
  // a11y default green is #00cd00.
  await expect(prompt).toHaveCSS("color", "rgb(0, 205, 0)");

  // The "error" run is red and the "warning" run is yellow.
  const error = ansi.getByText("error", { exact: true });
  await expect(error).toHaveCSS("color", "rgb(205, 0, 0)");
  const warning = ansi.getByText("warning", { exact: true });
  await expect(warning).toHaveCSS("color", "rgb(205, 205, 0)");

  // The "done" run uses a bright blue (94 -> bright-blue #5c5cff).
  const done = ansi.getByText("done", { exact: true });
  await expect(done).toHaveCSS("color", "rgb(92, 92, 255)");

  // The reset after "$" drops bold/color: " npm run build" is unstyled text.
  await expect(ansi).toContainText("npm run build");

  // It pairs with the terminal CodeWindow chrome.
  await expect(page.getByTestId("window").locator(".prompt")).toBeVisible();
});

test("AnsiOutput - wrap sets white-space: pre-wrap", async ({
  mount,
  page,
}) => {
  await mount(AnsiOutput);

  await expect(page.getByTestId("ansi")).toHaveCSS("white-space", "pre");
  await expect(page.getByTestId("ansi-wrap")).toHaveCSS(
    "white-space",
    "pre-wrap",
  );
});

test("AnsiOutput - auto-contrast keeps low-contrast spans readable", async ({
  mount,
  page,
}) => {
  await mount(AnsiOutputContrast);

  const auto = page.getByTestId("auto");

  // White text on a white background flips to black.
  await expect(auto.getByText("WW")).toHaveCSS("color", "rgb(0, 0, 0)");
  // A white background with the default foreground also flips to black.
  await expect(auto.getByText("BG")).toHaveCSS("color", "rgb(0, 0, 0)");
  // White on blue already contrasts, so it stays white (#e5e5e5).
  await expect(auto.getByText("BL")).toHaveCSS("color", "rgb(229, 229, 229)");

  // With autoContrast disabled, the white-on-white text is left untouched.
  await expect(page.getByTestId("off").getByText("WW")).toHaveCSS(
    "color",
    "rgb(229, 229, 229)",
  );
});

test("AnsiOutput - OSC 8 hyperlink renders as an anchor", async ({
  mount,
  page,
}) => {
  await mount(AnsiOutputLink);

  const link = page.getByTestId("ansi").locator("a");
  await expect(link).toHaveText("docs");
  await expect(link).toHaveAttribute("href", "https://example.com");

  const unsafe = page.getByTestId("ansi-unsafe");
  await expect(unsafe.locator("a")).toHaveCount(0);
  await expect(unsafe.locator("span", { hasText: "here" })).toBeVisible();
});

test("AnsiOutput - streamed appends match a single non-streamed render", async ({
  mount,
  page,
}) => {
  await mount(AnsiOutputStreaming);

  const append = page.getByTestId("append-chunk");
  // Each click appends a chunk; the 2nd and 4th split an SGR sequence and
  // an OSC 8 URI respectively across the append() boundary.
  await append.click();
  await append.click();
  await append.click();
  await append.click();

  const streamed = page.getByTestId("streamed");
  await expect(streamed.getByText("green")).toHaveCSS(
    "color",
    "rgb(0, 205, 0)",
  );
  const link = streamed.locator("a");
  await expect(link).toHaveText("docs");
  await expect(link).toHaveAttribute("href", "https://example.com");

  const reference = page.getByTestId("reference");
  await expect(streamed).toHaveText((await reference.textContent()) ?? "");
  expect(await streamed.innerHTML()).toBe(await reference.innerHTML());
});

test("Highlight", async ({ mount, page }) => {
  await mount(Highlight);
  await expect(page.locator("pre")).toHaveAttribute(
    "data-language",
    "typescript",
  );
  await expect(page.locator(".hljs-title")).toHaveText("add");
  await page.getByRole("button", { name: "Toggle", exact: true }).click();
  await expect(page.locator(".hljs-title")).toHaveText("hello");
});

test("Highlight - html language", async ({ mount, page }) => {
  await mount(Highlight);
  await page.getByRole("button", { name: "Toggle HTML" }).click();
  await expect(page.locator("pre")).toHaveAttribute("data-language", "html");
  await expect(page.locator(".language-css .hljs-selector-id")).toHaveText(
    "#content",
  );
  await expect(page.locator(".language-javascript .hljs-keyword")).toHaveText(
    "const",
  );
});

test("Highlight - astro language", async ({ mount, page }) => {
  await mount(Highlight);
  await page.getByRole("button", { name: "Toggle Astro" }).click();
  await expect(page.locator("pre")).toHaveAttribute("data-language", "astro");
  await expect(
    page.locator(".language-typescript .hljs-keyword").first(),
  ).toHaveText("export");
  await expect(page.locator(".hljs-attr")).toHaveText("client:load");
});

test("highlight action", async ({ mount, page }) => {
  await mount(HighlightAction);

  // The action highlights the element's contents in place.
  const code = page.locator("pre code.hljs");
  await expect(code).toBeVisible();
  await expect(code.locator(".hljs-keyword").first()).toHaveText("const");
  await expect(code.locator(".hljs-title").first()).toHaveText("add");

  // Updating `code` re-highlights in place.
  await page.getByRole("button", { name: "Update" }).click();
  await expect(code.locator(".hljs-keyword").first()).toHaveText("function");
  await expect(code.locator(".hljs-title").first()).toHaveText("hello");
});

test("highlight action - idempotent when `code` is omitted", async ({
  mount,
  page,
}) => {
  await mount(HighlightActionOmittedCode);

  const code = page.locator("pre code.hljs");
  await expect(code).toBeVisible();
  await expect(code.locator(".hljs-keyword").first()).toHaveText("const");

  // Simulate the element's `textContent` drifting away from the original
  // source, e.g. because a previous highlight pass (or unrelated DOM edit)
  // already ran.
  await code.evaluate((el) => {
    el.textContent = "not the original source";
  });

  // Updating without `code` should re-highlight the snapshot captured on
  // init, not the element's current (mutated) `textContent`.
  const button = page.getByRole("button", { name: "Update" });
  await button.click();
  await expect(code).toHaveText("const s = 1;");
  await expect(code.locator(".hljs-keyword").first()).toHaveText("const");

  await button.click();
  await expect(code).toHaveText("const s = 1;");
});

test("highlight action - grammar errors don't escape and leave content unchanged", async ({
  mount,
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));

  await mount(HighlightActionRegisterThrows);

  const code = page.locator("pre code");
  await expect(code).toHaveText("");
  await expect(code).not.toHaveClass(/hljs/);
  expect(errors).toEqual([]);
});

test("highlight action - destroy restores the original content", async ({
  mount,
  page,
}) => {
  const component = await mount(HighlightActionOmittedCode);

  const code = page.locator("pre code.hljs");
  await expect(code.locator(".hljs-keyword").first()).toHaveText("const");
  // Grab a handle before unmounting: Svelte removes the element from the
  // DOM on unmount, so it won't be reachable via `page.locator` afterward.
  const handle = await code.elementHandle();

  await component.unmount();

  expect(await handle?.evaluate((el) => el.innerHTML)).toBe("const s = 1;");
  expect(await handle?.evaluate((el) => el.className)).toBe("");
});

test("highlight action - dispatches highlighted and error events", async ({
  mount,
  page,
}) => {
  await mount(HighlightActionEvents);
  await expect(page.locator('[data-testid="last-event"]')).toHaveText(
    "highlighted",
  );
  await page.getByRole("button", { name: "Break" }).click();
  await expect(page.locator('[data-testid="last-event"]')).toHaveText("error");
});

test('highlight action - honors class="language-xxx" and errors when no class matches', async ({
  mount,
  page,
}) => {
  await mount(HighlightActionClassConvention);
  const code = page.locator("pre code.hljs");
  await expect(code).toBeVisible();
  await expect(code.locator(".hljs-keyword").first()).toHaveText("const");
  await expect(page.locator('[data-testid="last-event"]')).toHaveText("error");
});

/** Runs in the page: the color rule painting the token with `text`. */
function highlightColorOf(text: string) {
  for (const [name, highlight] of CSS.highlights) {
    for (const range of highlight) {
      if (range.toString() !== text) continue;
      const rules = [...document.querySelectorAll("style")]
        .map((style) => style.textContent ?? "")
        .join("");
      return new RegExp(`::highlight\\(${name}\\)\\{color:([^;}]+)`).exec(
        rules,
      )?.[1];
    }
  }
  return undefined;
}

test("paintHighlights - paints text with CSS highlights, updates, and cleans up", async ({
  mount,
  page,
}) => {
  const supported = await page.evaluate(
    () => typeof CSS !== "undefined" && "highlights" in CSS,
  );
  test.skip(!supported, "CSS Custom Highlight API not supported");
  await mount(PaintHighlights);
  const code = page.locator("pre code");
  await expect(page.getByTestId("engine")).toHaveText("css-highlights");
  await expect(code).toHaveText("const add = (a, b) => a + b;");
  expect(await code.locator("span").count()).toBe(0);
  expect(await page.evaluate(highlightColorOf, "const")).toBe("#d73a49");

  await page.getByRole("button", { name: "update" }).click();
  await expect(code).toHaveText("let total = 1;");
  expect(await page.evaluate(highlightColorOf, "let")).toBe("#d73a49");

  await page.getByRole("button", { name: "destroy" }).click();
  await expect(code).toHaveText("const add = (a, b) => a + b;");
  expect(await page.evaluate(() => CSS.highlights.size)).toBe(0);
  await expect(code).not.toHaveClass(/hljs/);
});

test("paintHighlights - renders spans without CSS.highlights", async ({
  mount,
  page,
}) => {
  await page.evaluate(() => {
    Reflect.deleteProperty(CSS, "highlights");
  });
  await mount(PaintHighlights);
  await expect(page.getByTestId("engine")).toHaveText("dom");
  await expect(page.locator("pre code .hljs-keyword").first()).toHaveText(
    "const",
  );
});

test("highlightAll - highlights each language-xxx block on a plain page", async ({
  mount,
  page,
}) => {
  await mount(HighlightAll);
  await expect(page.getByTestId("result")).toHaveText(
    "2 highlighted, 1 failed",
  );
  const highlighted = page.locator("pre code.hljs");
  await expect(highlighted).toHaveCount(2);
  await expect(highlighted.nth(0).locator(".hljs-keyword").first()).toHaveText(
    "const",
  );
  await expect(highlighted.nth(1).locator(".hljs-keyword").first()).toHaveText(
    "def",
  );
  await expect(page.locator("pre code:not(.hljs)")).toHaveText([
    "plain",
    "no class",
  ]);
});

test("<shl-code> - highlights its text, and follows language and code changes", async ({
  mount,
  page,
}) => {
  await mount(HighlightElement);

  const authored = page.getByTestId("authored").locator("pre > code.hljs");
  await expect(authored).toHaveText("const add = (a, b) => a + b;");
  await expect(authored.locator(".hljs-keyword").first()).toHaveText("const");

  const dynamic = page.getByTestId("dynamic").locator("pre > code");
  const lastEvent = page.getByTestId("last-event");
  await expect(dynamic.locator(".hljs-keyword").first()).toHaveText("def");
  await expect(lastEvent).toHaveText("highlighted python");

  await page.getByRole("button", { name: "rust" }).click();
  await page.getByRole("button", { name: "code" }).click();
  await expect(dynamic).toHaveText("fn main() {}");
  await expect(dynamic.locator(".hljs-keyword").first()).toHaveText("fn");
  await expect(lastEvent).toHaveText("highlighted rust");

  await page.getByRole("button", { name: "unknown" }).click();
  await expect(lastEvent).toHaveText("error");
  await expect(dynamic).toHaveText("fn main() {}");
  await expect(dynamic.locator("span")).toHaveCount(0);
});

test("HighlightAuto", async ({ mount, page }) => {
  await mount(HighlightAuto);

  await expect(page.locator(".hljs-selector-tag")).toHaveText("body");
  await expect(page.locator(".hljs-attribute")).toHaveText("background");
  await expect(page.locator(".hljs-number")).toHaveText("#000");

  // Language tag
  await expect(page.locator("pre")).toHaveAttribute("data-language", "css");
});

test("Highlight - exposes the scope-event stream via slot prop and on:highlight detail", async ({
  mount,
  page,
}) => {
  await mount(HighlightEvents);

  const expected = await page.getByTestId("expected-events").textContent();
  expect(expected).not.toBe("");
  await expect(page.getByTestId("slot-events")).toHaveText(expected ?? "");
  await expect(page.getByTestId("dispatch-events")).toHaveText(expected ?? "");
});

type PaintedRange = { start: number; end: number; scope: string };

/** Runs in the page: ranges registered by `Highlight` instances, by position. */
function collectHighlightRanges() {
  const out: (PaintedRange & { inCode: boolean })[] = [];
  for (const [name, highlight] of CSS.highlights) {
    const scope = /^hljs-highlight-\d+-(.+)$/.exec(name)?.[1];
    if (!scope) continue;
    for (const range of highlight as Iterable<AbstractRange>) {
      out.push({
        start: range.startOffset,
        end: range.endOffset,
        scope,
        inCode:
          range.startContainer.isConnected &&
          range.startContainer.parentElement?.matches("code.hljs") === true,
      });
    }
  }
  return out.sort((a, b) => a.start - b.start);
}

/** Runs in the page: the fixture's `cascadeRanges()`, as painted ranges. */
function collectExpectedRanges() {
  const json = document
    .querySelector('[data-testid="expected-ranges"]')
    ?.getAttribute("data-value");
  return (JSON.parse(json ?? "[]") as PaintedRange[]).map((range) => ({
    ...range,
    inCode: true,
  }));
}

/** The parts of the `page` fixture that `readResolvedEngine` uses. */
type EnginePage = {
  getByRole(
    role: "button",
    options: { name: string },
  ): { click(): Promise<void> };
  getByTestId(id: string): {
    getAttribute(name: string): Promise<string | null>;
  };
};

/** Clicks "read engine" and returns what `resolvedEngine()` reported. */
async function readResolvedEngine(page: EnginePage) {
  await page.getByRole("button", { name: "read engine" }).click();
  return page.getByTestId("resolved-engine").getAttribute("data-value");
}

test("Highlight css-highlights engine - paints plain text with one range per styled run", async ({
  mount,
  page,
}) => {
  const supported = await page.evaluate(
    () => typeof CSS !== "undefined" && "highlights" in CSS,
  );
  test.skip(!supported, "CSS Custom Highlight API not supported");

  await mount(HighlightCssHighlights);

  await expect.poll(() => readResolvedEngine(page)).toBe("css-highlights");
  const code = page.locator("code.hljs");
  await expect(code).toHaveText("const a = 1;");
  await expect(code.locator("*")).toHaveCount(0);
  // The swap to plain text keeps the focusable, named code region.
  await expect(code).toHaveAttribute("role", "region");
  await expect(code).toHaveAttribute("tabindex", "0");
  await expect(code).toHaveAccessibleName("Code");

  const expected = await page.evaluate(collectExpectedRanges);
  expect(expected.length).toBeGreaterThan(0);
  await expect
    .poll(() => page.evaluate(collectHighlightRanges))
    .toEqual(expected);

  const styles = (await page.locator("style").allTextContents()).join("");
  expect(styles).toMatch(
    /::highlight\(hljs-highlight-\d+-c\d+\)\{color:#d73a49\}/,
  );
});

test("Highlight css-highlights engine - repaints on code, language, theme, and engine changes", async ({
  mount,
  page,
}) => {
  const supported = await page.evaluate(
    () => typeof CSS !== "undefined" && "highlights" in CSS,
  );
  test.skip(!supported, "CSS Custom Highlight API not supported");

  await mount(HighlightCssHighlights);
  const code = page.locator("code.hljs");

  await page.getByRole("button", { name: "set code" }).click();
  await expect(code).toHaveText("let b = 'two';");
  await expect(code.locator("*")).toHaveCount(0);
  await expect
    .poll(() => page.evaluate(collectHighlightRanges))
    .toEqual(await page.evaluate(collectExpectedRanges));
  // The string run, `'two'`, gets the github string color.
  const stringRun = (await page.evaluate(collectHighlightRanges)).find(
    (range) => range.start === 8 && range.end === 13,
  );
  expect((await page.locator("style").allTextContents()).join("")).toContain(
    `-${stringRun?.scope}){color:#032f62}`,
  );

  await page.getByRole("button", { name: "set language" }).click();
  await expect
    .poll(() => page.evaluate(collectHighlightRanges))
    .toEqual(await page.evaluate(collectExpectedRanges));

  await page.getByRole("button", { name: "set theme" }).click();
  await expect
    .poll(async () => (await page.locator("style").allTextContents()).join(""))
    .toMatch(/::highlight\(hljs-highlight-\d+-c\d+\)\{color:#c678dd\}/);
  await expect
    .poll(() => page.evaluate(collectHighlightRanges))
    .toEqual(await page.evaluate(collectExpectedRanges));

  await page.getByRole("button", { name: "toggle engine" }).click();
  await expect(code.locator(".hljs-keyword")).toHaveText("let");
  await expect.poll(() => page.evaluate(collectHighlightRanges)).toEqual([]);

  await page.getByRole("button", { name: "toggle engine" }).click();
  await expect(code.locator("*")).toHaveCount(0);
  await expect
    .poll(() => page.evaluate(collectHighlightRanges))
    .toEqual(await page.evaluate(collectExpectedRanges));
});

test("Highlight css-highlights engine - unregisters its highlights on unmount", async ({
  mount,
  page,
}) => {
  const supported = await page.evaluate(
    () => typeof CSS !== "undefined" && "highlights" in CSS,
  );
  test.skip(!supported, "CSS Custom Highlight API not supported");

  const component = await mount(HighlightCssHighlights);
  await expect
    .poll(() => page.evaluate(collectHighlightRanges))
    .not.toEqual([] as PaintedRange[]);

  await component.unmount();
  expect(await page.evaluate(() => CSS.highlights.size)).toBe(0);
});

test("Highlight css-highlights engine - instances on one page use distinct names", async ({
  mount,
  page,
}) => {
  const supported = await page.evaluate(
    () => typeof CSS !== "undefined" && "highlights" in CSS,
  );
  test.skip(!supported, "CSS Custom Highlight API not supported");

  await mount(HighlightCssHighlightsTwoInstances);

  // Two Highlights and one HighlightEditable, in mount order. Each paints
  // `const` (offsets 0-5) under a name of its own.
  const keywordNames = () =>
    page.evaluate(() =>
      [...CSS.highlights]
        .filter(([, highlight]) =>
          [...(highlight as Iterable<AbstractRange>)].some(
            (range) => range.startOffset === 0 && range.endOffset === 5,
          ),
        )
        .map(([name]) => name)
        .sort((a, b) => Number(/\d+/.exec(a)) - Number(/\d+/.exec(b))),
    );
  await expect
    .poll(async () =>
      (await keywordNames()).map((name) => name.replace(/\d+/g, "N")).sort(),
    )
    .toEqual(["hljs-N-cN", "hljs-highlight-N-cN", "hljs-highlight-N-cN"]);
  const names = await keywordNames();
  expect(new Set(names).size).toBe(3);

  const [first, second] = names.filter((name) =>
    name.startsWith("hljs-highlight-"),
  ) as [string, string];
  const styles = (await page.locator("style").allTextContents()).join("");
  expect(styles).toContain(`::highlight(${first}){color:#d73a49}`);
  expect(styles).toContain(`::highlight(${second}){color:#c678dd}`);
});

/** The parts of the `page` fixture that `holdCascadeChunk` uses. */
type RoutingPage = {
  route(
    url: RegExp,
    handler: (route: {
      request(): { url(): string };
      continue(): Promise<void>;
      abort(): Promise<void>;
    }) => Promise<void>,
  ): Promise<unknown>;
  evaluate(
    fn: (src: string) => Promise<unknown>,
    arg: string,
  ): Promise<unknown>;
};

/**
 * Holds back the resolver chunk until `release()`, so a test can act while
 * `Highlight` waits for it.
 */
async function holdCascadeChunk(page: RoutingPage) {
  let release = () => {};
  const held = new Promise<void>((resolve) => {
    release = resolve;
  });
  let url = "";
  await page.route(/\/highlight-cascade-[\w-]+\.js$/, async (route) => {
    url = route.request().url();
    await held;
    await route.continue();
  });
  return {
    requested: () => url !== "",
    /** Lets the chunk through and waits until the page has run it. */
    async release() {
      release();
      await page.evaluate((src) => import(src), url);
    },
  };
}

/**
 * Runs in the page: records each moment a `<code>` shows plain text with no
 * highlight ranges on it, which is a flash of uncolored code.
 */
function watchForFlash() {
  const flashes: string[] = [];
  (window as unknown as { flashes: string[] }).flashes = flashes;
  const painted = (code: Element) => {
    for (const highlight of CSS.highlights.values()) {
      for (const range of highlight as Iterable<AbstractRange>) {
        if (code.contains(range.startContainer)) return true;
      }
    }
    return false;
  };
  new MutationObserver(() => {
    for (const code of document.querySelectorAll("code.hljs")) {
      // No token elements: Highlight's bare text, or the editor's lines.
      const plain = !code.querySelector('[class*="hljs-"]');
      if (plain && code.textContent && !painted(code)) {
        flashes.push(code.textContent);
      }
    }
  }).observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
  });
}

test("Highlight css-highlights engine - keeps the DOM markup until the resolver loads", async ({
  mount,
  page,
}) => {
  const supported = await page.evaluate(
    () => typeof CSS !== "undefined" && "highlights" in CSS,
  );
  test.skip(!supported, "CSS Custom Highlight API not supported");

  const chunk = await holdCascadeChunk(page);
  await page.evaluate(watchForFlash);
  await mount(HighlightCssHighlightsLazy);
  await expect.poll(chunk.requested).toBe(true);

  const code = page.locator("code.hljs");
  await expect(code.locator(".hljs-keyword")).toHaveText("const");
  expect(await page.evaluate(() => CSS.highlights.size)).toBe(0);

  await chunk.release();
  await expect(code.locator("*")).toHaveCount(0);
  await expect
    .poll(() => page.evaluate(collectHighlightRanges))
    .not.toEqual([] as PaintedRange[]);
  expect(
    await page.evaluate(
      () => (window as unknown as { flashes: string[] }).flashes,
    ),
  ).toEqual([]);
});

test("Highlight css-highlights engine - reports the DOM engine until the first paint", async ({
  mount,
  page,
}) => {
  const supported = await page.evaluate(
    () => typeof CSS !== "undefined" && "highlights" in CSS,
  );
  test.skip(!supported, "CSS Custom Highlight API not supported");

  const chunk = await holdCascadeChunk(page);
  await mount(HighlightCssHighlightsLazy);
  await expect.poll(chunk.requested).toBe(true);

  await expect(page.locator("code .hljs-keyword")).toHaveText("const");
  expect(await readResolvedEngine(page)).toBe("dom");

  await chunk.release();
  await expect(page.locator("code.hljs *")).toHaveCount(0);
  await expect.poll(() => readResolvedEngine(page)).toBe("css-highlights");
});

test("Highlight css-highlights engine - reports the DOM engine when the resolver fails to load", async ({
  mount,
  page,
}) => {
  const supported = await page.evaluate(
    () => typeof CSS !== "undefined" && "highlights" in CSS,
  );
  test.skip(!supported, "CSS Custom Highlight API not supported");

  const chunkUrl = /\/highlight-cascade-[\w-]+\.js$/;
  const failed = page.waitForEvent("requestfailed", (request) =>
    chunkUrl.test(request.url()),
  );
  await page.route(chunkUrl, (route) => route.abort());
  await mount(HighlightCssHighlightsLazy);
  await failed;
  // Let the failed import's callbacks run.
  await page.evaluate(
    () => new Promise((resolve) => requestAnimationFrame(resolve)),
  );

  const code = page.locator("code.hljs");
  await expect(code.locator(".hljs-keyword")).toHaveText("const");
  expect(await readResolvedEngine(page)).toBe("dom");
  expect(await page.evaluate(() => CSS.highlights.size)).toBe(0);

  // Later updates keep the "dom" markup too.
  await page.getByRole("button", { name: "set code" }).click();
  await expect(code.locator(".hljs-keyword")).toHaveText("let");
  expect(await readResolvedEngine(page)).toBe("dom");
});

test("Highlight css-highlights engine - paints the latest props once the resolver loads", async ({
  mount,
  page,
}) => {
  const supported = await page.evaluate(
    () => typeof CSS !== "undefined" && "highlights" in CSS,
  );
  test.skip(!supported, "CSS Custom Highlight API not supported");

  const chunk = await holdCascadeChunk(page);
  await mount(HighlightCssHighlightsLazy);
  await expect.poll(chunk.requested).toBe(true);
  await page.getByRole("button", { name: "set code" }).click();
  await page.getByRole("button", { name: "set theme" }).click();

  const code = page.locator("code.hljs");
  await expect(code.locator(".hljs-keyword")).toHaveText("let");
  await chunk.release();
  await expect(code).toHaveText("let b = 'two';");
  await expect(code.locator("*")).toHaveCount(0);
  // atom-one-dark's keyword color, not github's.
  await expect
    .poll(async () => (await page.locator("style").allTextContents()).join(""))
    .toMatch(/::highlight\(hljs-highlight-\d+-c\d+\)\{color:#c678dd\}/);
  const styles = (await page.locator("style").allTextContents()).join("");
  expect(styles).not.toContain("#d73a49");
  const ranges = await page.evaluate(collectHighlightRanges);
  expect(ranges.some((range) => range.start === 0 && range.end === 3)).toBe(
    true,
  );
});

test("Highlight css-highlights engine - keeps the DOM markup when the engine switches back during the load", async ({
  mount,
  page,
}) => {
  const supported = await page.evaluate(
    () => typeof CSS !== "undefined" && "highlights" in CSS,
  );
  test.skip(!supported, "CSS Custom Highlight API not supported");

  const chunk = await holdCascadeChunk(page);
  await mount(HighlightCssHighlightsLazy);
  await expect.poll(chunk.requested).toBe(true);
  await page.getByRole("button", { name: "toggle engine" }).click();
  await chunk.release();

  await expect(page.locator("code .hljs-keyword")).toHaveText("const");
  expect(await page.evaluate(() => CSS.highlights.size)).toBe(0);
});

test("Highlight css-highlights engine - paints nothing when unmounted during the load", async ({
  mount,
  page,
}) => {
  const supported = await page.evaluate(
    () => typeof CSS !== "undefined" && "highlights" in CSS,
  );
  test.skip(!supported, "CSS Custom Highlight API not supported");

  const chunk = await holdCascadeChunk(page);
  await mount(HighlightCssHighlightsLazy);
  await expect.poll(chunk.requested).toBe(true);
  await page.getByRole("button", { name: "unmount" }).click();
  await expect(page.locator("code")).toHaveCount(0);
  await chunk.release();
  // Let the load's callbacks run.
  await page.evaluate(
    () => new Promise((resolve) => requestAnimationFrame(resolve)),
  );

  expect(await page.evaluate(() => CSS.highlights.size)).toBe(0);
  const styles = (await page.locator("style").allTextContents()).join("");
  expect(styles).not.toContain("::highlight(");
});

/** Runs in the page: the editor's ranges, as `[text, highlight name]`. */
function editorRanges() {
  const out: [string, string][] = [];
  for (const [name, highlight] of CSS.highlights) {
    for (const range of highlight as Iterable<AbstractRange>) {
      out.push([(range as Range).toString(), name]);
    }
  }
  return out;
}

test("HighlightEditable css-highlights engine - keeps the DOM spans until the resolver loads", async ({
  mount,
  page,
}) => {
  const supported = await page.evaluate(
    () => typeof CSS !== "undefined" && "highlights" in CSS,
  );
  test.skip(!supported, "CSS Custom Highlight API not supported");

  const chunk = await holdCascadeChunk(page);
  await page.evaluate(watchForFlash);
  await mount(HighlightEditableCssHighlightsLazy);
  await expect.poll(chunk.requested).toBe(true);

  const code = page.locator("code.hljs");
  await expect(code.locator(".hljs-keyword")).toHaveText("const");
  expect(await page.evaluate(() => CSS.highlights.size)).toBe(0);

  await chunk.release();
  await expect(code.locator('[class*="hljs-"]')).toHaveCount(0);
  await expect
    .poll(async () =>
      (await page.evaluate(editorRanges)).some(([text]) => text === "const"),
    )
    .toBe(true);
  expect(
    await page.evaluate(
      () => (window as unknown as { flashes: string[] }).flashes,
    ),
  ).toEqual([]);
});

test("HighlightEditable css-highlights engine - reports the DOM engine until the first paint", async ({
  mount,
  page,
}) => {
  const supported = await page.evaluate(
    () => typeof CSS !== "undefined" && "highlights" in CSS,
  );
  test.skip(!supported, "CSS Custom Highlight API not supported");

  const chunk = await holdCascadeChunk(page);
  await mount(HighlightEditableCssHighlightsLazy);
  await expect.poll(chunk.requested).toBe(true);

  const code = page.locator("code.hljs");
  await expect(code.locator(".hljs-keyword")).toHaveText("const");
  expect(await readResolvedEngine(page)).toBe("dom");

  await chunk.release();
  await expect(code.locator('[class*="hljs-"]')).toHaveCount(0);
  await expect.poll(() => readResolvedEngine(page)).toBe("css-highlights");
});

test("HighlightEditable css-highlights engine - reports the DOM engine when the resolver fails to load", async ({
  mount,
  page,
}) => {
  const supported = await page.evaluate(
    () => typeof CSS !== "undefined" && "highlights" in CSS,
  );
  test.skip(!supported, "CSS Custom Highlight API not supported");

  const chunkUrl = /\/highlight-cascade-[\w-]+\.js$/;
  const failed = page.waitForEvent("requestfailed", (request) =>
    chunkUrl.test(request.url()),
  );
  await page.route(chunkUrl, (route) => route.abort());
  await mount(HighlightEditableCssHighlightsLazy);
  await failed;
  // Let the failed import's callbacks run.
  await page.evaluate(
    () => new Promise((resolve) => requestAnimationFrame(resolve)),
  );

  const code = page.locator("code.hljs");
  await expect(code.locator(".hljs-keyword")).toHaveText("const");
  expect(await readResolvedEngine(page)).toBe("dom");
  expect(await page.evaluate(() => CSS.highlights.size)).toBe(0);

  // A later paint tries the load again. It fails too, so the spans stay.
  await page.getByRole("button", { name: "set code" }).click();
  await expect(code.locator(".hljs-keyword")).toHaveText("let");
  expect(await readResolvedEngine(page)).toBe("dom");
});

test("HighlightEditable css-highlights engine - paints the latest props once the resolver loads", async ({
  mount,
  page,
}) => {
  const supported = await page.evaluate(
    () => typeof CSS !== "undefined" && "highlights" in CSS,
  );
  test.skip(!supported, "CSS Custom Highlight API not supported");

  const chunk = await holdCascadeChunk(page);
  await mount(HighlightEditableCssHighlightsLazy);
  await expect.poll(chunk.requested).toBe(true);
  await page.getByRole("button", { name: "set code" }).click();
  await page.getByRole("button", { name: "set theme" }).click();

  const code = page.locator("code.hljs");
  await expect(code.locator(".hljs-keyword")).toHaveText("let");
  await chunk.release();
  await expect(code).toHaveText("let b = 'two';");
  await expect(code.locator('[class*="hljs-"]')).toHaveCount(0);
  // atom-one-dark's keyword color, not github's.
  await expect
    .poll(async () => (await page.locator("style").allTextContents()).join(""))
    .toMatch(/::highlight\(hljs-\d+-c\d+\)\{color:#c678dd\}/);
  const styles = (await page.locator("style").allTextContents()).join("");
  expect(styles).not.toContain("#d73a49");
  const ranges = await page.evaluate(editorRanges);
  expect(ranges.some(([text]) => text === "let")).toBe(true);
});

test("HighlightEditable css-highlights engine - keeps the DOM spans when the engine switches back during the load", async ({
  mount,
  page,
}) => {
  const supported = await page.evaluate(
    () => typeof CSS !== "undefined" && "highlights" in CSS,
  );
  test.skip(!supported, "CSS Custom Highlight API not supported");

  const chunk = await holdCascadeChunk(page);
  await mount(HighlightEditableCssHighlightsLazy);
  await expect.poll(chunk.requested).toBe(true);
  await page.getByRole("button", { name: "toggle engine" }).click();
  await chunk.release();
  // Let the load's callbacks run.
  await page.evaluate(
    () => new Promise((resolve) => requestAnimationFrame(resolve)),
  );

  await expect(page.locator("code .hljs-keyword")).toHaveText("const");
  expect(await page.evaluate(() => CSS.highlights.size)).toBe(0);
});

test("HighlightEditable css-highlights engine - paints nothing when unmounted during the load", async ({
  mount,
  page,
}) => {
  const supported = await page.evaluate(
    () => typeof CSS !== "undefined" && "highlights" in CSS,
  );
  test.skip(!supported, "CSS Custom Highlight API not supported");

  const chunk = await holdCascadeChunk(page);
  await mount(HighlightEditableCssHighlightsLazy);
  await expect.poll(chunk.requested).toBe(true);
  await page.getByRole("button", { name: "unmount" }).click();
  await expect(page.locator("code")).toHaveCount(0);
  await chunk.release();
  // Let the load's callbacks run.
  await page.evaluate(
    () => new Promise((resolve) => requestAnimationFrame(resolve)),
  );

  expect(await page.evaluate(() => CSS.highlights.size)).toBe(0);
  const styles = (await page.locator("style").allTextContents()).join("");
  expect(styles).not.toContain("::highlight(");
});

type ColorMismatch = { sample: number; text: string; dom: string; css: string };

/**
 * Runs in the page: each character's computed color and background under
 * the "dom" engine's `<span>`s and under the "css-highlights" engine's
 * `::highlight()` rules, for each sample pair in a colors fixture. Returns
 * the runs where they differ. The "css-highlights" `<code>` may split its
 * text across nodes, as HighlightEditable's lines do.
 */
function colorMismatches() {
  const none = (value: string) =>
    value === "transparent" || value === "rgba(0, 0, 0, 0)" ? "" : value;
  const out: ColorMismatch[] = [];
  for (const domRoot of document.querySelectorAll<HTMLElement>(
    '[data-engine="dom"]',
  )) {
    const sample = Number(domRoot.dataset.sample);
    const domCode = domRoot.querySelector("code") as HTMLElement;
    const cssCode = document.querySelector(
      `[data-engine="css-highlights"][data-sample="${sample}"] code`,
    ) as HTMLElement;
    const text = domCode.textContent ?? "";

    const dom: string[] = [];
    const walker = document.createTreeWalker(domCode, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const parent = node.parentElement as HTMLElement;
      // A span's text sits on its nearest painted ancestor span.
      let background = "";
      for (let el = parent; el !== domCode && !background;) {
        background = none(getComputedStyle(el).backgroundColor);
        el = el.parentElement as HTMLElement;
      }
      const style = `${getComputedStyle(parent).color} ${background}`.trim();
      for (let i = 0; i < (node.textContent ?? "").length; i++) dom.push(style);
    }

    const css = Array.from(text, () => getComputedStyle(cssCode).color);
    if (
      cssCode.querySelector('[class*="hljs-"]') ||
      cssCode.textContent !== text
    ) {
      out.push({ sample, text: "<markup>", dom: text, css: cssCode.innerHTML });
      continue;
    }
    // Each text node's offset into `text`.
    const offsets = new Map<Node, number>();
    const cssWalker = document.createTreeWalker(cssCode, NodeFilter.SHOW_TEXT);
    let offset = 0;
    for (let node = cssWalker.nextNode(); node; node = cssWalker.nextNode()) {
      offsets.set(node, offset);
      offset += (node.textContent ?? "").length;
    }
    for (const [name, highlight] of CSS.highlights) {
      for (const range of highlight as Iterable<AbstractRange>) {
        const start = offsets.get(range.startContainer);
        const end = offsets.get(range.endContainer);
        if (start === undefined || end === undefined) continue;
        const pseudo = getComputedStyle(cssCode, `::highlight(${name})`);
        const style = `${pseudo.color} ${none(pseudo.backgroundColor)}`.trim();
        for (
          let i = start + range.startOffset;
          i < end + range.endOffset;
          i++
        ) {
          css[i] = style;
        }
      }
    }

    for (let i = 0; i < text.length; i++) {
      if (dom[i] === css[i] || /\s/.test(text[i] as string)) continue;
      const last = out[out.length - 1];
      if (
        last?.sample === sample &&
        last.dom === dom[i] &&
        last.css === css[i] &&
        text.lastIndexOf(last.text, i) + last.text.length === i
      ) {
        last.text += text[i];
      } else {
        out.push({
          sample,
          text: text[i] as string,
          dom: dom[i] as string,
          css: css[i] as string,
        });
      }
    }
  }
  return out;
}

/** Runs in the page: true once every css-highlights sample has painted. */
function colorsPainted() {
  const prefixes = new Set(
    [...CSS.highlights.keys()].map((name) => name.replace(/-c\d+$/, "")),
  );
  return (
    prefixes.size ===
    document.querySelectorAll('[data-engine="css-highlights"]').length
  );
}

for (const [label, theme] of [
  // Styles `.hljs-title.function_` and `.hljs-title.class_` apart from
  // `.hljs-title`.
  ["monokai CSS", styles.monokai],
  // No compound rules: `title.function_` falls back to `.hljs-title`.
  ["vs2015 CSS", styles.vs2015],
  // Compound rules in the same color as `.hljs-title`.
  ["github CSS", styles.github],
  ["monokai ThemePalette", palettes.monokai],
  ["vs2015 ThemePalette", palettes.vs2015],
] as const) {
  test(`Highlight css-highlights engine - matches the DOM engine's token colors (${label})`, async ({
    mount,
    page,
  }) => {
    const supported = await page.evaluate(
      () => typeof CSS !== "undefined" && "highlights" in CSS,
    );
    test.skip(!supported, "CSS Custom Highlight API not supported");

    await mount(HighlightCssHighlightsColors, { props: { theme } });
    await expect.poll(() => page.evaluate(colorsPainted)).toBe(true);
    expect(await page.evaluate(colorMismatches)).toEqual([]);
  });
}

for (const [label, theme] of [
  ["monokai CSS", styles.monokai],
  ["vs2015 CSS", styles.vs2015],
  ["github CSS", styles.github],
  ["monokai ThemePalette", palettes.monokai],
] as const) {
  test(`HighlightEditable css-highlights engine - matches the DOM engine's token colors (${label})`, async ({
    mount,
    page,
  }) => {
    const supported = await page.evaluate(
      () => typeof CSS !== "undefined" && "highlights" in CSS,
    );
    test.skip(!supported, "CSS Custom Highlight API not supported");

    await mount(HighlightEditableCssHighlightsColors, { props: { theme } });
    await expect.poll(() => page.evaluate(colorsPainted)).toBe(true);
    expect(await page.evaluate(colorMismatches)).toEqual([]);
  });
}

for (const [label, theme] of [
  ["monokai CSS", styles.monokai],
  ["vs2015 CSS", styles.vs2015],
  ["github CSS", styles.github],
] as const) {
  test(`HighlightEditable css-highlights engine - keeps token colors after edits (${label})`, async ({
    mount,
    page,
  }) => {
    // Mounts every sample under both engines and types one key at a time.
    // That takes up to 10 s on its own in WebKit under load.
    test.slow();
    const supported = await page.evaluate(
      () => typeof CSS !== "undefined" && "highlights" in CSS,
    );
    test.skip(!supported, "CSS Custom Highlight API not supported");

    await mount(HighlightEditableCssHighlightsColors, { props: { theme } });
    await expect.poll(() => page.evaluate(colorsPainted)).toBe(true);

    const editor = page.locator(
      '[data-engine="css-highlights"][data-sample="0"] code',
    );
    const caretAtStart = () =>
      editor.evaluate((el) => {
        el.focus();
        const text = el.querySelector("span")?.firstChild ?? el;
        document.getSelection()?.collapse(text, 0);
      });

    // A new line with compound scopes (title.class_) shifts the rest down.
    await caretAtStart();
    await page.keyboard.type("class Foo extends Bar {}\n");
    await expect(editor).toContainText("class Foo extends Bar {}");
    await expect.poll(() => page.evaluate(colorMismatches)).toEqual([]);

    // An open comment recolors every later line.
    await caretAtStart();
    await page.keyboard.type("/*");
    await expect.poll(() => page.evaluate(colorMismatches)).toEqual([]);

    // Closing it restores them.
    await page.keyboard.press("Backspace");
    await page.keyboard.press("Backspace");
    await expect.poll(() => page.evaluate(colorMismatches)).toEqual([]);
  });
}

test("Highlight css-highlights engine - matches the DOM engine's token colors for every bundled theme", async ({
  browserName,
  mount,
  page,
}) => {
  test.skip(browserName !== "chromium", "One browser covers the resolver");
  test.setTimeout(240_000);

  const component = await mount(HighlightCssHighlightsColors, {
    props: { theme: styles.github },
  });
  const themes: [string, string | (typeof palettes)["github"]][] = [
    ...Object.entries(styles).map(([name, theme]): [string, string] => [
      `styles/${name}`,
      theme,
    ]),
    ...Object.entries(palettes).map(
      ([name, theme]): [string, (typeof palettes)["github"]] => [
        `themes/${name}`,
        theme,
      ],
    ),
  ];
  expect(themes.length).toBeGreaterThan(400);
  /** Theme -> its mismatches, for themes that have any. */
  const failures: Record<string, ColorMismatch[]> = {};
  for (const [key, theme] of themes) {
    // eslint-disable-next-line no-await-in-loop -- one theme on the page at a time
    await component.update({ props: { theme } });
    // `colorMismatches` stays empty only once the new theme has painted.
    let mismatches: ColorMismatch[] = [];
    for (let attempt = 0; attempt < 20; attempt++) {
      // eslint-disable-next-line no-await-in-loop -- polls until the theme paints
      mismatches = await page.evaluate(colorMismatches);
      if (mismatches.length === 0) break;
      await page.waitForTimeout(25);
    }
    if (mismatches.length > 0) failures[key] = mismatches;
  }
  expect(failures).toEqual({});
});

test("Highlight css-highlights engine - falls back to the DOM engine without CSS.highlights", async ({
  mount,
  page,
}) => {
  await page.evaluate(() => {
    Reflect.deleteProperty(CSS, "highlights");
  });

  await mount(HighlightCssHighlights);

  await expect(page.locator("code .hljs-keyword")).toHaveText("const");
  expect(await readResolvedEngine(page)).toBe("dom");
});

test("Highlight - dispatches on:highlight for empty code", async ({
  mount,
  page,
}) => {
  await mount(HighlightEmptyCode);

  await expect(page.getByTestId("dispatch-count")).toHaveText("1");
  await expect(page.getByTestId("highlighted")).toHaveText('""');
  await expect(page.getByTestId("events")).toHaveText("[]");
});

test("Highlight - dispatches on:highlight once per change, not per re-render", async ({
  mount,
  page,
}) => {
  await mount(HighlightDispatchOnce);

  await expect(page.getByTestId("dispatch-count")).toHaveText("1");
  await page.getByRole("button", { name: "Toggle langtag" }).click();
  await expect(page.getByTestId("dispatch-count")).toHaveText("1");
});

test("Highlight - wrap sets white-space: pre-wrap", async ({ mount, page }) => {
  await mount(HighlightWrap);

  await expect(page.locator("pre")).toHaveCSS("white-space", "pre-wrap");
});

test("HighlightAuto - exposes the scope-event stream via slot prop and on:highlight detail", async ({
  mount,
  page,
}) => {
  await mount(HighlightAutoEvents);

  const expected = await page.getByTestId("expected-events").textContent();
  expect(expected).not.toBe("");
  await expect(page.getByTestId("slot-events")).toHaveText(expected ?? "");
  await expect(page.getByTestId("dispatch-events")).toHaveText(expected ?? "");
});

test("HighlightAuto - dispatches on:highlight for empty code", async ({
  mount,
  page,
}) => {
  await mount(HighlightAutoEmptyCode);

  await expect(page.getByTestId("dispatch-count")).toHaveText("1");
  await expect(page.getByTestId("highlighted")).toHaveText('""');
  const events = await page.getByTestId("events").textContent();
  expect(events).not.toBe("");
  expect(JSON.parse(events ?? "[]")).not.toEqual([]);
});

test("HighlightAuto - dispatches on:highlight when no candidate language matches", async ({
  mount,
  page,
}) => {
  await mount(HighlightAutoNoCandidate);

  await expect(page.getByTestId("dispatch-count")).toHaveText("1");
  await expect(page.getByTestId("language")).toHaveText('""');
});

test("HighlightAuto - dispatches on:highlight once per change, not per re-render", async ({
  mount,
  page,
}) => {
  await mount(HighlightAutoDispatchOnce);

  await expect(page.getByTestId("dispatch-count")).toHaveText("1");
  await page.getByRole("button", { name: "Toggle langtag" }).click();
  await expect(page.getByTestId("dispatch-count")).toHaveText("1");
});

test("HighlightAuto - exposes secondBest in the event detail", async ({
  mount,
  page,
}) => {
  await mount(HighlightAutoSecondBest);

  const expected = await page.getByTestId("expected-second-best").textContent();
  expect(expected).not.toBe("");
  await expect(page.getByTestId("dispatch-second-best")).toHaveText(
    expected ?? "",
  );
});

test("HighlightAutoLazy - loads candidate grammars and highlights", async ({
  mount,
  page,
}) => {
  await mount(HighlightAutoLazy);

  await expect(page.locator("pre")).toHaveAttribute("data-language", "css");
  await expect(page.locator(".hljs-selector-tag")).toHaveText("body");
  await expect(page.locator(".hljs-attribute").last()).toHaveText("background");
  await expect(page.getByTestId("dispatch-count")).toHaveText("1");
  await expect(page.getByTestId("language")).toHaveText("css");
});

test("HighlightAutoLazy - drops a result for stale code", async ({
  mount,
  page,
}) => {
  await mount(HighlightAutoLazyStaleRace);

  await expect(page.locator("pre")).toHaveAttribute("data-language", "css");
  await page.getByRole("button", { name: "Race" }).click();
  await expect(page.getByTestId("done")).toHaveText("true");
  await expect(page.locator("pre")).toHaveAttribute("data-language", "css");
  await expect(page.getByTestId("language")).toHaveText("css");
  await expect(page.getByTestId("dispatch-count")).toHaveText("1");
});

test("HighlightAutoLazy - dispatches on:highlight once per change", async ({
  mount,
  page,
}) => {
  await mount(HighlightAutoLazyDispatchOnce);

  await expect(page.getByTestId("dispatch-count")).toHaveText("1");
  await expect(page.getByTestId("language")).toHaveText(
    /^(javascript|typescript)$/,
  );
  await page.getByRole("button", { name: "Toggle langtag" }).click();
  await expect(page.locator("pre")).toHaveAttribute("data-language", /script/);
  await expect(page.getByTestId("dispatch-count")).toHaveText("1");
});

test("HighlightSvelte - exposes the scope-event stream via slot prop and on:highlight detail", async ({
  mount,
  page,
}) => {
  await mount(HighlightSvelteEvents);

  const expected = await page.getByTestId("expected-events").textContent();
  expect(expected).not.toBe("");
  await expect(page.getByTestId("slot-events")).toHaveText(expected ?? "");
  await expect(page.getByTestId("dispatch-events")).toHaveText(expected ?? "");
});

test("HighlightSvelte - dispatches on:highlight for empty code", async ({
  mount,
  page,
}) => {
  await mount(HighlightSvelteEmptyCode);

  await expect(page.getByTestId("dispatch-count")).toHaveText("1");
  await expect(page.getByTestId("highlighted")).toHaveText('""');
  await expect(page.getByTestId("events")).toHaveText("[]");
});

test("HighlightSvelte - dispatches on:highlight once per change, not per re-render", async ({
  mount,
  page,
}) => {
  await mount(HighlightSvelteDispatchOnce);

  await expect(page.getByTestId("dispatch-count")).toHaveText("1");
  await page.getByRole("button", { name: "Toggle langtag" }).click();
  await expect(page.getByTestId("dispatch-count")).toHaveText("1");
});

test("SvelteHighlight", async ({ mount, page }) => {
  await mount(SvelteHighlight);
  await expect(page.locator("pre")).toHaveAttribute("data-language", "svelte");
  await expect(page.locator(".hljs-variable").first()).toHaveText("on:");
  await expect(page.locator(".language-typescript")).toBeVisible();
  await expect(page.locator(".hljs-variable.language_")).toHaveText("console");
});

test("LineNumbers - basic functionality", async ({ mount, page }) => {
  await mount(LineNumbers);
  await expect(page.getByText("1")).toBeVisible();

  await expect(page.locator(".hljs-keyword")).toHaveText("const");
  await expect(page.locator(".hljs-title")).toHaveText("add");

  const lineNumbersColumn = page.locator("td.hljs").first();
  await expect(lineNumbersColumn).toHaveCSS("position", "sticky");
  await expect(lineNumbersColumn).not.toHaveClass(/hideBorder/);
  await expect(lineNumbersColumn).toHaveAttribute("aria-hidden", "true");
});

test("LineNumbers - hide border", async ({ mount, page }) => {
  await mount(LineNumbersHideBorder);

  const lineNumbersColumn = page.locator("td.hljs").first();
  await expect(lineNumbersColumn).toHaveClass(/hideBorder/);
});

test("LineNumbers - wrap lines", async ({ mount, page }) => {
  await mount(LineNumbersWrapLines);

  const preElement = page.locator("pre.wrapLines");
  await expect(preElement).toBeVisible();
});

test("LineNumbers - custom starting number", async ({ mount, page }) => {
  await mount(LineNumbersCustomStartingLine);

  await expect(page.getByText("100")).toBeVisible();
});

test("LineNumbers - renders a windowed lines array sized for the full document", async ({
  mount,
  page,
}) => {
  await mount(LineNumbersLinesInput);

  const windowed = page.getByTestId("windowed");
  const full = page.getByTestId("full");

  // The window covers lines 3-4 of the 100-line document, rendered as row
  // numbers 3 and 4 (not 1 and 2), with the gutter sized for all 100.
  const windowedNumbers = await windowed.locator("td.hljs").allTextContents();
  expect(windowedNumbers.map((text) => text.trim())).toEqual(["3", "4"]);

  const windowedWidth = await windowed
    .locator("td.hljs")
    .first()
    .evaluate((el) => getComputedStyle(el).width);
  const fullWidth = await full
    .locator("td.hljs")
    .first()
    .evaluate((el) => getComputedStyle(el).width);
  expect(windowedWidth).toBe(fullWidth);
});

test("LineNumbers - preserves a span across a multi-line block comment", async ({
  mount,
  page,
}) => {
  await mount(LineNumbersMultilineSpan);

  const rows = page.locator("tbody > tr");
  await expect(rows).toHaveCount(3);

  await Promise.all(
    [0, 1, 2].map((i) =>
      expect(rows.nth(i).locator("td:last-child .hljs-comment")).toBeVisible(),
    ),
  );
});

test("LineNumbers - sizes the gutter by the final rendered line number", async ({
  mount,
  page,
}) => {
  await mount(LineNumbersGutterOverflow);

  const smallGutterCells = page.getByTestId("small").locator("td.hljs");
  await expect(smallGutterCells.last()).toHaveText("1001");

  const smallOverflows = await smallGutterCells
    .last()
    .evaluate((el) => el.scrollWidth > el.clientWidth);
  expect(smallOverflows).toBe(false);

  // A much larger line count (6 digits) still gets a gutter wide enough to
  // avoid overflow -- the calc()-based width scales linearly with digit
  // count, not just the two digits DIGIT_WIDTH used to be tuned for.
  const largeGutterCells = page.getByTestId("large").locator("td.hljs");
  await expect(largeGutterCells.last()).toHaveText("100001");

  const largeOverflows = await largeGutterCells
    .last()
    .evaluate((el) => el.scrollWidth > el.clientWidth);
  expect(largeOverflows).toBe(false);
});

test("LineNumbers - langtag", async ({ mount, page }) => {
  await mount(LineNumbersLangtag);

  await expect(page.locator("div.langtag")).toBeVisible();
  await expect(page.locator("div.langtag")).toHaveAttribute(
    "data-language",
    "typescript",
  );
  await expect(page.locator("div.langtag")).toHaveCSS("position", "relative");
  await expect(page.locator(".hljs-keyword")).toHaveText("const");
});

test("LineNumbers - gutter follows dir=rtl via logical properties", async ({
  mount,
  page,
}) => {
  await mount(LineNumbersRtl);

  const gutter = page.locator("td.hljs").first();
  // "text-align: end" is preserved as a logical keyword in computed style;
  // it resolves to right-aligned text under dir="rtl".
  await expect(gutter).toHaveCSS("text-align", "end");

  const table = page.locator("table");
  const gutterBox = await gutter.boundingBox();
  const tableBox = await table.boundingBox();
  expect(gutterBox).not.toBeNull();
  expect(tableBox).not.toBeNull();
  expect(
    Math.abs(
      (gutterBox?.x ?? 0) +
        (gutterBox?.width ?? 0) -
        ((tableBox?.x ?? 0) + (tableBox?.width ?? 0)),
    ),
  ).toBeLessThan(1);
});

test("LineNumbers - CSS variables override container styles without !important", async ({
  mount,
  page,
}) => {
  await mount(LineNumbersCssVariables);

  const container = page.locator("div[data-language]");
  await expect(container).toBeVisible();

  // --border-radius is applied to the outer container
  await expect(container).toHaveCSS("border-top-left-radius", "12px");
  await expect(container).toHaveCSS("border-bottom-right-radius", "12px");

  // --overflow-x overrides the hard-coded "auto" default (resolves #280)
  await expect(container).toHaveCSS("overflow-x", "hidden");

  // --max-width is applied to the outer container
  await expect(container).toHaveCSS("max-width", "320px");
});

test("LineNumbers - focus lines dim/blur un-highlighted lines", async ({
  mount,
  page,
}) => {
  await mount(LineNumbersFocusLines);

  const rows = page.locator("tr");

  // The highlighted line (index 1) is not dimmed.
  await expect(rows.nth(1)).not.toHaveClass(/dimmed/);

  // The remaining lines are dimmed and receive the opacity/filter effect.
  await expect(rows.nth(0)).toHaveClass(/dimmed/);
  await expect(rows.nth(2)).toHaveClass(/dimmed/);

  const dimmedCode = rows.nth(0).locator("pre");
  await expect(dimmedCode).toHaveCSS("opacity", "0.4");
  await expect(dimmedCode).toHaveCSS("filter", "blur(2px)");
});

test("LineNumbers - lineStates colors added/removed lines and exempts focus lines from dimming", async ({
  mount,
  page,
}) => {
  await mount(LineNumbersLineStates);

  const rows = page.locator("tr");

  // Index 1: "added" -- colored, not dimmed.
  await expect(rows.nth(1)).not.toHaveClass(/dimmed/);
  await expect(rows.nth(1).locator("td:last-child .line-background")).toHaveCSS(
    "background-color",
    "rgba(46, 204, 113, 0.15)",
  );

  // Index 2: "removed" -- colored, not dimmed.
  await expect(rows.nth(2)).not.toHaveClass(/dimmed/);
  await expect(rows.nth(2).locator("td:last-child .line-background")).toHaveCSS(
    "background-color",
    "rgba(231, 76, 60, 0.15)",
  );

  // Index 4: "focus" -- exempt from dimming, but no background overlay.
  await expect(rows.nth(4)).not.toHaveClass(/dimmed/);
  await expect(rows.nth(4).locator(".line-background")).toHaveCount(0);

  // Index 0 and 3: untouched -- dimmed like plain highlightedLines behavior.
  await expect(rows.nth(0)).toHaveClass(/dimmed/);
  await expect(rows.nth(3)).toHaveClass(/dimmed/);
  await expect(rows.nth(0).locator("pre")).toHaveCSS("opacity", "0.4");
});

test("Language tag styling", async ({ mount, page }) => {
  await mount(Highlight, {
    props: {
      langtag: true,
      code: "const x = 1;",
      language: { name: "javascript", register: () => {} },
      style: "--langtag-background: red; --langtag-color: white;",
    },
  });

  const langTag = page.locator("[data-language]");
  await expect(langTag).toBeVisible();
  // Could add more specific style checks if needed
});

test("Auto-highlighting detects language", async ({ mount, page }) => {
  await mount(HighlightAuto, {
    props: {
      code: "body { color: red; }",
    },
  });

  // Should detect CSS and apply appropriate highlighting
  await expect(page.locator(".hljs-selector-tag")).toBeVisible();
  await expect(page.locator("pre")).toHaveAttribute("data-language", "css");
});

test("Auto-highlighting with language restriction", async ({ mount, page }) => {
  await mount(HighlightAutoLanguageRestriction);

  // Should detect as javascript since we restricted to ["javascript", "typescript"]
  await expect(page.locator("pre")).toHaveAttribute(
    "data-language",
    "javascript",
  );

  // Should have JavaScript highlighting
  await expect(page.locator(".hljs-keyword")).toBeVisible();
  await expect(page.locator(".hljs-number")).toHaveText("42");
});

test("LangTag", async ({ mount, page }) => {
  await mount(LangTag);

  await expect(page.locator("pre.langtag")).toBeVisible();
  await expect(page.locator("pre")).toHaveAttribute(
    "data-language",
    "typescript",
  );
  await expect(page.locator(".hljs-keyword")).toHaveText("const");
  await expect(page.locator(".hljs-title")).toHaveText("add");

  const preElement = page.locator("pre.langtag");
  await expect(preElement).toHaveCSS("position", "relative");
});

test("LangTag - offset recipe combines correctly with CopyButton", async ({
  mount,
  page,
}) => {
  await mount(LangTagCopyButton);

  const pre = page.locator("pre.langtag");
  await expect(pre).toBeVisible();
  await expect(pre).toHaveAttribute("data-language", "typescript");
  await expect(page.getByRole("button", { name: "Copy" })).toBeVisible();

  const vars = await pre.evaluate((el) => {
    const cs = getComputedStyle(el);
    return {
      top: cs.getPropertyValue("--langtag-top").trim(),
      right: cs.getPropertyValue("--langtag-right").trim(),
      padding: cs.getPropertyValue("--langtag-padding").trim(),
      fontSize: cs.getPropertyValue("--langtag-font-size").trim(),
    };
  });
  expect(vars).toEqual({
    top: "0",
    right: "3em",
    padding: "0.25em 0.5em",
    fontSize: "0.75em",
  });
});

test("CopyButton - copies via the native Clipboard API", async ({
  mount,
  page,
  browserName,
}) => {
  test.skip(
    browserName !== "chromium",
    "Clipboard permissions are Chromium-only",
  );

  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);

  const component = await mount(CopyButton);

  const button = page.getByRole("button", { name: "Copy" });
  await expect(button).toBeVisible();
  await button.click();

  const clipboard = await page.evaluate(() => navigator.clipboard.readText());
  expect(clipboard).toBe("const add = (a: number, b: number) => a + b;");

  // The "copied" state is reflected on the button, then reverts after the timeout.
  await expect(
    component.getByRole("button", { name: "Copied!" }),
  ).toBeVisible();
  await expect(component.getByRole("button", { name: "Copy" })).toBeVisible({
    timeout: 3_000,
  });
});

test("CopyButton - custom copy prop overrides the Clipboard API", async ({
  mount,
  page,
}) => {
  const component = await mount(CopyButtonCustomCopy);

  await expect(page.getByTestId("copied")).toHaveText("");
  const button = component.getByRole("button");
  await button.click();
  await expect(page.getByTestId("copied")).toHaveText(
    "const add = (a: number, b: number) => a + b;",
  );

  // CSS custom properties customize the button without !important.
  await expect(button).toHaveCSS("width", "60px");
  await expect(button).toHaveCSS("z-index", "5");
});

test("CopyButton - ignores duplicate clicks while in the copied state", async ({
  mount,
  page,
}) => {
  const component = await mount(CopyButtonCustomCopy);

  const button = component.getByRole("button");
  await button.click();

  // The "copied" icon is shown (aria-label reflects the copied state).
  await expect(button).toHaveAttribute("aria-label", "Copied!");
  await expect(page.getByTestId("count")).toHaveText("1");

  // Clicking again while copied must not fire another copy...
  await button.click();
  await expect(page.getByTestId("count")).toHaveText("1");
  // ...and the "copied" icon remains visible.
  await expect(button).toHaveAttribute("aria-label", "Copied!");

  // The state reverts after the configured timeout (1000ms here).
  await expect(button).toHaveAttribute("aria-label", "Copy", {
    timeout: 3_000,
  });
});

test("CopyButton - dedupes clicks while an async copy is in flight", async ({
  mount,
  page,
}) => {
  const component = await mount(CopyButtonAsyncCopy);

  const button = component.getByRole("button");
  await button.click();

  // The copy is in flight (slot exposes `copying`); clicking again is ignored.
  await expect(page.getByTestId("pending")).toBeVisible();
  await expect(page.getByTestId("count")).toHaveText("1");
  await button.click();
  await expect(page.getByTestId("count")).toHaveText("1");

  // Once it resolves, the "copied" state is shown, then reverts.
  await expect(button).toHaveAttribute("aria-label", "Copied!", {
    timeout: 3_000,
  });
  await expect(button).toHaveAttribute("aria-label", "Copy", {
    timeout: 3_000,
  });
});

test("CopyButton - transform strips decoration before copying and reporting on:copy", async ({
  mount,
  page,
  browserName,
}) => {
  test.skip(
    browserName !== "chromium",
    "Clipboard permissions are Chromium-only",
  );

  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);

  const component = await mount(CopyButtonTransform);

  await component.getByRole("button").click();

  const clipboard = await page.evaluate(() => navigator.clipboard.readText());
  expect(clipboard).toBe("npm i\nadded 1 package");
  await expect(page.getByTestId("detail")).toHaveText("npm i\nadded 1 package");
});

test("CopyButton - absolute false lays out inline instead of overlaying", async ({
  mount,
  page,
}) => {
  await mount(CopyButtonAbsolute);

  await expect(page.getByRole("button", { name: "Copy" })).toHaveCSS(
    "position",
    "static",
  );
});

test("HighlightEditable - renders an editable, highlighted block", async ({
  mount,
  page,
}) => {
  await mount(HighlightEditable);

  await expect(page.locator("[contenteditable='true']")).toBeVisible();
  await expect(page.locator(".hljs-keyword").first()).toHaveText("const");
  await expect(page.getByTestId("code")).toHaveAttribute(
    "data-value",
    "const a = 1;",
  );
  await expect(page.getByTestId("entries")).toHaveAttribute("data-value", "1");
  await expect(page.getByTestId("can-undo")).toHaveAttribute(
    "data-value",
    "false",
  );
});

test("HighlightEditable - repaints when the language prop changes without input", async ({
  mount,
  page,
}) => {
  await mount(HighlightEditableLanguageSwap);

  // plaintext has no token spans for this code.
  await expect(page.locator(".hljs-keyword")).toHaveCount(0);

  await page.getByTestId("switch-language").click();

  // typescript's grammar highlights "const" without any input event firing.
  await expect(page.locator(".hljs-keyword").first()).toHaveText("const");
});

test("HighlightEditable - typing updates the bound code and fires change", async ({
  mount,
  page,
}) => {
  await mount(HighlightEditable);

  const editor = page.locator("[contenteditable='true']");
  await editor.click();
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.press("ArrowRight"); // collapse caret to end
  await page.keyboard.type(" // ok");

  await expect(page.getByTestId("code")).toHaveAttribute(
    "data-value",
    "const a = 1; // ok",
  );
  await expect(page.getByTestId("changes")).not.toHaveAttribute(
    "data-value",
    "0",
  );
});

test("HighlightEditable - preserves caret position across re-highlight", async ({
  mount,
  page,
}) => {
  await mount(HighlightEditable, { props: { initialCode: "abcd" } });

  const editor = page.locator("[contenteditable='true']");
  await editor.click();
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.press("ArrowLeft"); // collapse caret to start
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight"); // caret after "ab"
  await page.keyboard.type("XY");

  // Inserted at the caret (not at the start), proving the caret survives the
  // re-highlight that runs on each keystroke.
  await expect(page.getByTestId("code")).toHaveAttribute(
    "data-value",
    "abXYcd",
  );
});

test("HighlightEditable - Enter inserts a newline and Tab inserts indent", async ({
  mount,
  page,
}) => {
  await mount(HighlightEditable, { props: { initialCode: "a" } });

  const editor = page.locator("[contenteditable='true']");
  await editor.click();
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.press("ArrowRight"); // caret to end
  await page.keyboard.press("Enter");
  await page.keyboard.type("b");
  await expect(page.getByTestId("code")).toHaveAttribute("data-value", "a\nb");

  await page.keyboard.press("Tab");
  await expect(page.getByTestId("code")).toHaveAttribute(
    "data-value",
    "a\nb  ",
  );
});

test("HighlightEditable - Escape then Tab releases focus instead of indenting", async ({
  mount,
  page,
}) => {
  await mount(HighlightEditable, { props: { initialCode: "a" } });

  const editor = page.locator("[contenteditable='true']");
  await editor.click();
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.press("ArrowRight"); // caret to end

  // Plain Tab still indents.
  await page.keyboard.press("Tab");
  await expect(page.getByTestId("code")).toHaveAttribute("data-value", "a  ");

  // Escape then Tab moves focus out instead of indenting; code is unchanged.
  await page.keyboard.press("Escape");
  await page.keyboard.press("Tab");
  await expect(page.getByTestId("after")).toBeFocused();
  await expect(page.getByTestId("code")).toHaveAttribute("data-value", "a  ");

  // Escape then any other key clears the flag, so the next Tab indents again.
  await editor.click();
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Escape");
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("Tab");
  await expect(page.getByTestId("code")).toHaveAttribute("data-value", "a    ");
});

test("HighlightEditable - Tab and Shift+Tab indent/dedent selected lines", async ({
  mount,
  page,
}) => {
  await mount(HighlightEditable, { props: { initialCode: "a\nb" } });

  const editor = page.locator("[contenteditable='true']");
  await editor.click();
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.press("Tab");
  await expect(page.getByTestId("code")).toHaveAttribute(
    "data-value",
    "  a\n  b",
  );

  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.press("Shift+Tab");
  await expect(page.getByTestId("code")).toHaveAttribute("data-value", "a\nb");
});

test("HighlightEditable - undo and redo walk the history", async ({
  mount,
  page,
}) => {
  await mount(HighlightEditable);

  await page.getByTestId("insert").click();
  await expect(page.getByTestId("code")).toHaveAttribute(
    "data-value",
    "const a = 1;X",
  );
  await expect(page.getByTestId("can-undo")).toHaveAttribute(
    "data-value",
    "true",
  );

  await page.getByTestId("undo").click();
  await expect(page.getByTestId("code")).toHaveAttribute(
    "data-value",
    "const a = 1;",
  );
  await expect(page.getByTestId("can-redo")).toHaveAttribute(
    "data-value",
    "true",
  );

  await page.getByTestId("redo").click();
  await expect(page.getByTestId("code")).toHaveAttribute(
    "data-value",
    "const a = 1;X",
  );
});

test("HighlightEditable - undo preserves caret position", async ({
  mount,
  page,
}) => {
  await mount(HighlightEditable, { props: { initialCode: "abcd" } });

  const editor = page.locator("[contenteditable='true']");
  await editor.click();
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.type("XY");
  await expect(page.getByTestId("code")).toHaveAttribute(
    "data-value",
    "abXYcd",
  );

  await page.keyboard.press("ControlOrMeta+z");
  await expect(page.getByTestId("code")).toHaveAttribute("data-value", "abcd");

  await page.keyboard.type("Q");
  await expect(page.getByTestId("code")).toHaveAttribute("data-value", "abQcd");
});

test("HighlightEditable - native undo (execCommand) routes through the custom history", async ({
  mount,
  page,
}) => {
  await mount(HighlightEditable, { props: { initialCode: "ab" } });

  const editor = page.locator("[contenteditable='true']");
  await editor.click();
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.press("ArrowRight"); // collapse caret to end
  await page.keyboard.type("X");
  await expect(page.getByTestId("code")).toHaveAttribute("data-value", "abX");

  // Wait past the 250ms typing-coalesce window so "Y" is its own history entry.
  await page.waitForTimeout(300);
  await page.keyboard.type("Y");
  await expect(page.getByTestId("code")).toHaveAttribute("data-value", "abXY");

  // The Edit-menu / execCommand path fires beforeinput historyUndo, distinct
  // from the Ctrl/Cmd+Z keydown path already covered above.
  await editor.evaluate(() => document.execCommand("undo"));

  await expect(page.getByTestId("code")).toHaveAttribute("data-value", "abX");
  await expect(page.getByTestId("can-undo")).toHaveAttribute(
    "data-value",
    "true",
  );
  await expect(page.getByTestId("can-redo")).toHaveAttribute(
    "data-value",
    "true",
  );
});

test("HighlightEditable - setCode and clear replace the document", async ({
  mount,
  page,
}) => {
  await mount(HighlightEditable);

  await page.getByTestId("set-code").click();
  await expect(page.getByTestId("code")).toHaveAttribute("data-value", "xyz");
  await expect(page.getByTestId("can-undo")).toHaveAttribute(
    "data-value",
    "true",
  );

  await page.getByTestId("clear").click();
  await expect(page.getByTestId("code")).toHaveAttribute("data-value", "");
});

test("HighlightEditable - typing over a one-line document keeps the editor in sync", async ({
  mount,
  page,
}) => {
  await mount(HighlightEditable);

  const editor = page.locator("[contenteditable='true']");
  await editor.focus();
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.type("one");
  await expect(page.getByTestId("code")).toHaveAttribute("data-value", "one");

  await page.getByTestId("set-code").click();
  await expect(editor).toHaveText("xyz");
});

test("HighlightEditable - readonly blocks edits but keeps selection and reads working", async ({
  mount,
  page,
}) => {
  await mount(HighlightEditable, {
    props: { initialCode: "const a = 1;", readonly: true },
  });

  const editor = page.locator("[contenteditable='false']");
  await expect(editor).toHaveCount(1);

  await editor.click();
  await page.keyboard.type("XYZ");
  await expect(page.getByTestId("code")).toHaveAttribute(
    "data-value",
    "const a = 1;",
  );
  await expect(page.getByTestId("changes")).toHaveAttribute("data-value", "0");

  await page.getByTestId("insert").click();
  await page.getByTestId("indent").click();
  await page.getByTestId("outdent").click();
  await page.getByTestId("set-code").click();
  await page.getByTestId("clear").click();
  await expect(page.getByTestId("code")).toHaveAttribute(
    "data-value",
    "const a = 1;",
  );
  await expect(page.getByTestId("changes")).toHaveAttribute("data-value", "0");

  await page.getByTestId("select-all").click();
  const selected = await page.evaluate(() => window.getSelection()?.toString());
  expect(selected).toBe("const a = 1;");
});

test("HighlightEditable - drop inserts only the plain-text payload", async ({
  mount,
  page,
}) => {
  await mount(HighlightEditable, { props: { initialCode: "a" } });

  const editor = page.locator("[contenteditable='true']");
  await editor.click();
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.press("ArrowRight"); // caret to end

  await editor.evaluate((el) => {
    const dataTransfer = new DataTransfer();
    dataTransfer.setData("text/plain", "b");
    dataTransfer.setData("text/html", "<b>bold</b>");
    el.dispatchEvent(
      new DragEvent("drop", { bubbles: true, cancelable: true, dataTransfer }),
    );
  });

  await expect(page.getByTestId("code")).toHaveAttribute("data-value", "ab");
});

test("HighlightEditable - readonly blocks dropped text", async ({
  mount,
  page,
}) => {
  await mount(HighlightEditable, {
    props: { initialCode: "a", readonly: true },
  });

  const editor = page.locator("[contenteditable='false']");
  await editor.evaluate((el) => {
    const dataTransfer = new DataTransfer();
    dataTransfer.setData("text/plain", "b");
    el.dispatchEvent(
      new DragEvent("drop", { bubbles: true, cancelable: true, dataTransfer }),
    );
  });

  await expect(page.getByTestId("code")).toHaveAttribute("data-value", "a");
});

test("HighlightEditable - focus outline uses the --outline-color variable", async ({
  mount,
  page,
}) => {
  await mount(HighlightEditable);

  const editor = page.locator("[contenteditable='true']");
  await editor.click();
  await expect(editor).toHaveCSS("outline-color", "rgb(255, 0, 0)");
});

test("HighlightEditable - only repaints the edited line, leaving others' DOM connected", async ({
  mount,
  page,
}) => {
  const lines = Array.from({ length: 20 }, (_, i) => `line ${i}`).join("\n");
  await mount(HighlightEditable, { props: { initialCode: lines } });

  const editor = page.locator("[contenteditable='true']");
  const firstLine = editor.locator("> span").first();
  const handle = await firstLine.elementHandle();

  // Click directly into the last line (rather than select-all + collapse)
  // so the caret lands inside that line's element.
  await editor.locator("> span").last().click();
  await page.keyboard.type("!");

  const code = await page.getByTestId("code").getAttribute("data-value");
  expect(code).toHaveLength(lines.length + 1);
  // Line 0's element survives the edit: only the last line's DOM was
  // touched, proving the repaint didn't rebuild the whole document.
  expect(await handle?.evaluate((el) => el.isConnected)).toBe(true);
});

test("HighlightEditable - leaves the DOM and caret alone when typing doesn't change the markup", async ({
  mount,
  page,
}) => {
  const lines = Array.from({ length: 20 }, (_, i) => `// note ${i}`).join("\n");
  await mount(HighlightEditable, { props: { initialCode: lines } });

  const editor = page.locator("[contenteditable='true']");
  const comment = editor.locator("> span").nth(10).locator(".hljs-comment");
  const text = await comment.evaluateHandle((el) => el.firstChild);
  await comment.click();
  await page.evaluate(() => {
    const state = window as unknown as { selectionWrites: number };
    state.selectionWrites = 0;
    const addRange = Selection.prototype.addRange;
    Selection.prototype.addRange = function (range) {
      state.selectionWrites++;
      addRange.call(this, range);
    };
  });
  // Typing inside a comment keeps it one comment token: the browser's
  // own insert already matches the repaint, so neither is redone.
  await page.keyboard.type("xyz");

  const code = await page.getByTestId("code").getAttribute("data-value");
  // Contiguous in line 10: the caret stayed put between keys.
  expect(code?.split("\n")[10]).toContain("xyz");
  expect(code?.replace("xyz", "")).toBe(lines);
  expect(await text.evaluate((node) => node?.isConnected)).toBe(true);
  expect(
    await page.evaluate(
      () => (window as unknown as { selectionWrites: number }).selectionWrites,
    ),
  ).toBe(0);
});

test("HighlightEditable - Enter mid-document keeps later lines' DOM connected", async ({
  mount,
  page,
}) => {
  const lines = Array.from({ length: 20 }, (_, i) => `line ${i}`).join("\n");
  await mount(HighlightEditable, { props: { initialCode: lines } });

  const editor = page.locator("[contenteditable='true']");
  // A line's content nodes, unlike its <span>, are replaced by a rewrite.
  const lastLine = await editor
    .locator("> span")
    .last()
    .evaluateHandle((el) => el.firstChild);

  // Wherever the click lands in line 10, Enter splits it there and the
  // caret moves to the new line, so the typed "Z" follows the "\n".
  await editor.locator("> span").nth(10).click();
  await page.keyboard.press("Enter");
  await page.keyboard.type("Z");

  const code = await page.getByTestId("code").getAttribute("data-value");
  expect(code?.split("\n")).toHaveLength(21);
  expect(code?.replace("\nZ", "")).toBe(lines);
  await expect(editor.locator("> span")).toHaveCount(21);
  // The lines below shifted down one index without being rewritten.
  expect(await lastLine.evaluate((node) => node?.isConnected)).toBe(true);
});

test("HighlightEditable - handles bursts of typing on a large document within budget", async ({
  mount,
  page,
}) => {
  test.slow();
  const lines = Array.from({ length: 2000 }, (_, i) => `line ${i}`).join("\n");
  await mount(HighlightEditable, { props: { initialCode: lines } });

  const editor = page.locator("[contenteditable='true']");
  await editor.click();
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.press("ArrowRight"); // collapse caret to the end

  // Dispatched in-page (not via Playwright's per-key round trip) so the
  // measurement reflects our own repaint/caret-restore cost, not IPC
  // overhead. This is a coarse smoke check, not a tight perf budget: it
  // catches an O(document) regression (e.g. a full innerHTML rebuild) for a
  // 2,000-line document without being flaky on ordinary keystroke cost.
  const elapsed = await editor.evaluate(() => {
    const start = performance.now();
    for (let i = 0; i < 50; i++) {
      document.execCommand("insertText", false, "x");
    }
    return performance.now() - start;
  });

  expect(elapsed).toBeLessThan(5000);
  await expect(page.getByTestId("code")).toHaveAttribute(
    "data-value",
    `${lines}${"x".repeat(50)}`,
  );
});

test("HighlightEditable css-highlights engine - paints tokens with no nested per-token spans", async ({
  mount,
  page,
}) => {
  const supported = await page.evaluate(
    () => typeof CSS !== "undefined" && "highlights" in CSS,
  );
  test.skip(!supported, "CSS Custom Highlight API not supported");

  await mount(HighlightEditableCssHighlights);

  await expect.poll(() => readResolvedEngine(page)).toBe("css-highlights");

  const editor = page.locator("[contenteditable='true']");
  // One <span> per line (reused from the DOM engine's line structure), but
  // no nested per-token spans: tokens are painted as CSS.highlights ranges.
  await expect(editor.locator("> span")).toHaveCount(1);
  await expect(editor.locator("span span")).toHaveCount(0);

  // Ranges are named by resolved style, so find the keyword by its text.
  const keywordPainted = await page.evaluate(() =>
    [...CSS.highlights.values()].some((highlight) =>
      [...highlight].some((range) => range.toString() === "const"),
    ),
  );
  expect(keywordPainted).toBe(true);
});

test("HighlightEditable css-highlights engine - unrelated lines stay connected across edits", async ({
  mount,
  page,
}) => {
  const supported = await page.evaluate(
    () => typeof CSS !== "undefined" && "highlights" in CSS,
  );
  test.skip(!supported, "CSS Custom Highlight API not supported");

  const lines = Array.from({ length: 5 }, (_, i) => `line ${i}`).join("\n");
  await mount(HighlightEditableCssHighlights, {
    props: { initialCode: lines },
  });

  const editor = page.locator("[contenteditable='true']");
  const firstLine = editor.locator("> span").first();
  const handle = await firstLine.elementHandle();

  // Click (rather than press End, whose landing offset differs across
  // browsers for this structure) and type from wherever the click lands --
  // the assertion below only cares that the edit was recorded and that
  // unrelated lines were never touched, not the exact caret offset.
  await editor.locator("> span").last().click();
  await page.keyboard.type("x".repeat(20));

  const code = await page.getByTestId("code").getAttribute("data-value");
  expect(code).toHaveLength(lines.length + 20);
  expect(await handle?.evaluate((el) => el.isConnected)).toBe(true);
});

test("HighlightEditable css-highlights engine - keeps the edited line's text node when typing", async ({
  mount,
  page,
}) => {
  const supported = await page.evaluate(
    () => typeof CSS !== "undefined" && "highlights" in CSS,
  );
  test.skip(!supported, "CSS Custom Highlight API not supported");

  const lines = Array.from({ length: 5 }, (_, i) => `const v${i} = 1;`).join(
    "\n",
  );
  await mount(HighlightEditableCssHighlights, {
    props: { initialCode: lines },
  });
  await expect.poll(() => readResolvedEngine(page)).toBe("css-highlights");

  const editor = page.locator("[contenteditable='true']");
  const line = editor.locator("> span").nth(2);
  const text = await line.evaluateHandle((el) => el.firstChild);
  await line.click();
  await page.keyboard.type("xyz");

  const code = await page.getByTestId("code").getAttribute("data-value");
  expect(code?.split("\n")[2]).toContain("xyz");
  expect(code?.replace("xyz", "")).toBe(lines);
  // The browser typed into the line's text node, so the repaint kept it
  // and only redrew the ranges over it.
  expect(await text.evaluate((node) => node?.isConnected)).toBe(true);
  expect(
    await text.evaluate((node) =>
      [...CSS.highlights.values()].some((highlight) =>
        [...highlight].some(
          (range) =>
            range instanceof Range &&
            range.startContainer === node &&
            range.toString() === "const",
        ),
      ),
    ),
  ).toBe(true);
});

test("HighlightEditable css-highlights engine - Enter mid-document repaints shifted lines", async ({
  mount,
  page,
}) => {
  const supported = await page.evaluate(
    () => typeof CSS !== "undefined" && "highlights" in CSS,
  );
  test.skip(!supported, "CSS Custom Highlight API not supported");

  const lines = Array.from({ length: 6 }, (_, i) => `const a${i} = ${i};`).join(
    "\n",
  );
  await mount(HighlightEditableCssHighlights, {
    props: { initialCode: lines },
  });

  const editor = page.locator("[contenteditable='true']");
  // The first paint is "dom" until the theme's resolver loads; wait for the
  // "css-highlights" repaint, which rewrites every line, before taking a node.
  await expect
    .poll(() => page.evaluate(() => CSS.highlights.size))
    .toBeGreaterThan(0);
  // A line's content nodes, unlike its <span>, are replaced by a rewrite.
  const lastLine = await editor
    .locator("> span")
    .last()
    .evaluateHandle((el) => el.firstChild);
  await editor.locator("> span").nth(2).click();
  await page.keyboard.press("Enter");
  await page.keyboard.type("Z");

  const code = await page.getByTestId("code").getAttribute("data-value");
  expect(code?.replace("\nZ", "")).toBe(lines);
  await expect(editor.locator("> span")).toHaveCount(7);
  expect(await lastLine.evaluate((node) => node?.isConnected)).toBe(true);

  // Every line still has its "const" keyword painted, and no range points
  // at a detached text node.
  const painted = await page.evaluate(() => {
    const ranges = [...CSS.highlights.values()].flatMap((highlight) =>
      [...highlight].filter((range) => range.toString() === "const"),
    );
    return {
      count: ranges.length,
      connected: ranges.every((range) => range.startContainer.isConnected),
    };
  });
  expect(painted).toEqual({ count: 6, connected: true });
});

test("HighlightEditable css-highlights engine - falls back to the DOM engine without CSS.highlights", async ({
  mount,
  page,
}) => {
  // No page navigation happens between CT mounts, so deleting the API
  // directly (rather than via an init script, which only fires on
  // navigation) is what actually takes effect before the component reads it.
  await page.evaluate(() => {
    Reflect.deleteProperty(CSS, "highlights");
  });

  await mount(HighlightEditableCssHighlights);

  await expect(page.locator(".hljs-keyword").first()).toHaveText("const");
  expect(await readResolvedEngine(page)).toBe("dom");
});

test("createEditor - keeps prerendered markup that matches its code", async ({
  mount,
  page,
}) => {
  await mount(EditablePrerendered);

  const code = page.locator("code");
  await expect(page.getByTestId("kept")).toHaveAttribute("data-value", "true");
  await expect(page.getByTestId("comments")).toHaveAttribute("data-value", "0");
  await expect(code.locator(".hljs-keyword").first()).toHaveText("const");
  expect(await code.evaluate((el) => el.textContent)).toBe(
    "const a = 1;\nlet b = 'two';",
  );

  // Edits patch the adopted lines as they would painted ones.
  // Caret at the end of the code; End after a click is unreliable across browsers.
  await code.evaluate((el) => {
    (el as HTMLElement).focus();
    const range = document.createRange();
    range.selectNodeContents(el);
    range.collapse(false);
    const selection = document.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
  });
  await page.keyboard.press("Enter");
  await page.keyboard.type("var c;");
  await expect(code).toHaveText("const a = 1;\nlet b = 'two';\nvar c;");
  await expect(code.locator(".hljs-keyword")).toHaveText([
    "const",
    "let",
    "var",
  ]);
});

test("createEditor - repaints prerendered markup for other code", async ({
  mount,
  page,
}) => {
  await mount(EditablePrerendered, {
    props: { renderedCode: "let a = 1;", code: "const z = 2;" },
  });

  const code = page.locator("code");
  await expect(page.getByTestId("kept")).toHaveAttribute("data-value", "false");
  await expect(code.locator(".hljs-keyword").first()).toHaveText("const");
  expect(await code.evaluate((el) => el.textContent)).toBe("const z = 2;");
});

test("Search - shows a match count and highlights occurrences in the rendered window", async ({
  mount,
  page,
}) => {
  const supported = await page.evaluate(
    () => typeof CSS !== "undefined" && "highlights" in CSS,
  );

  await mount(HighlightSearch);

  await page.getByTestId("query").fill("NEEDLE");
  await expect(page.getByTestId("count")).not.toHaveText("0");

  if (supported) {
    const painted = await page.evaluate(() => {
      const highlight = CSS.highlights.get("shl-search");
      return highlight ? highlight.size > 0 : false;
    });
    expect(painted).toBe(true);
  } else {
    await expect(page.locator("mark[data-shl-search]").first()).toBeVisible();
  }
});

test("Search - next scrolls the current match into the rendered window", async ({
  mount,
  page,
}) => {
  await mount(HighlightSearch);

  const virtual = page.getByTestId("virtual");
  await page.getByTestId("query").fill("NEEDLE");
  await expect(page.getByTestId("count")).not.toHaveText("0");

  const next = page.getByTestId("next");
  // Lines 0-4 form the first match cluster, all inside the initial rendered
  // window; the 6th match (index 5) is line 200, well outside it.
  // Each click's scroll must land before the next.
  for (let i = 0; i < 5; i += 1) await next.click();

  await expect(virtual.locator('[data-line="200"]')).toBeVisible();
});

test("Search - falls back to <mark> wrapping without CSS.highlights", async ({
  mount,
  page,
}) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));

  await mount(HighlightSearch, { props: { forceFallback: true } });

  await page.getByTestId("query").fill("NEEDLE");
  await expect(page.locator("mark[data-shl-search]").first()).toBeVisible();
  expect(await page.locator("mark[data-shl-search]").count()).toBeGreaterThan(
    0,
  );

  expect(errors).toEqual([]);
});

test("Search - registers a highlight via the CSS Custom Highlight API", async ({
  mount,
  page,
}) => {
  const supported = await page.evaluate(
    () => typeof CSS !== "undefined" && "highlights" in CSS,
  );
  test.skip(!supported, "CSS Custom Highlight API not supported");

  await mount(HighlightSearch);

  await page.getByTestId("query").fill("NEEDLE");
  await expect(page.getByTestId("count")).not.toHaveText("0");

  const size = await page.evaluate(
    () => CSS.highlights.get("shl-search")?.size ?? 0,
  );
  expect(size).toBeGreaterThan(0);
});

test("HighlightStream - streaming chunks (split mid-keyword and mid-template-literal) settle to Highlight's output", async ({
  mount,
  page,
}) => {
  await mount(HighlightStream);

  const appendChunk = page.getByTestId("append-chunk");
  const highlightCount = page.getByTestId("highlight-count");
  const stream = page.getByTestId("stream").locator("code");

  // Each chunk must trigger at least one `on:highlight`, even though bursts
  // within a single frame coalesce into fewer highlight passes. The chunks
  // (see HighlightStream.test.svelte) never contain a newline until the
  // stream finishes, so the visible text growing after every chunk -  not
  // just once at the end - also guards against a provisional render that
  // only shows *complete lines*: an in-progress line would otherwise stay
  // invisible until its "\n" arrives instead of updating as chunks stream
  // in (see CHANGELOG for the regression this caught).
  let previousCount = (await highlightCount.textContent()) ?? "0";
  let previousLength = 0;
  for (let sent = 1; sent <= 5; sent++) {
    // Each chunk's effect on-screen must be observed before the next chunk is sent.
    await appendChunk.click();
    await expect(highlightCount).not.toHaveText(previousCount);
    previousCount = (await highlightCount.textContent()) ?? previousCount;
    // `highlightCount`'s DOM update landing doesn't guarantee `stream`'s own
    // (larger, differently-structured) DOM update has landed in the same
    // paint, so poll this instead of a one-shot read.
    await expect
      .poll(async () => (await stream.textContent())?.length ?? 0)
      .toBeGreaterThan(previousLength);
    previousLength = (await stream.textContent())?.length ?? 0;
  }

  await page.getByTestId("finish").click();

  const reference = page.getByTestId("reference").locator("code");
  await expect(stream).toHaveText("const greet = () => `Hello, world!`;");
  // Svelte's `{@html}` leaves anchor comments in the reference; they carry
  // no content, and the stream view writes none.
  expect(withoutComments(await stream.innerHTML())).toBe(
    withoutComments(await reference.innerHTML()),
  );
});

test("HighlightStream - mid-line chunks keep on:highlight payload growing without newlines", async ({
  mount,
  page,
}) => {
  await mount(HighlightStreamMidLineHighlight);

  const appendChunk = page.getByTestId("append-chunk");
  const lengthsEl = page.getByTestId("payload-lengths");

  let previousLength = 0;
  for (let sent = 1; sent <= 4; sent++) {
    // Each chunk's highlight payload must be observed before the next append.
    await appendChunk.click();
    // Mount / empty-code passes may push 0-length payloads first; assert on
    // the latest length after this append so mid-line growth is what we check.
    await expect
      .poll(async () => {
        const lengths = JSON.parse(
          (await lengthsEl.textContent()) ?? "[]",
        ) as number[];
        return lengths[lengths.length - 1] ?? 0;
      })
      .toBeGreaterThan(previousLength);
    const lengths = JSON.parse(
      (await lengthsEl.textContent()) ?? "[]",
    ) as number[];
    previousLength = lengths[lengths.length - 1] ?? 0;
    expect(previousLength).toBeGreaterThan(0);
  }

  await page.getByTestId("finish").click();
  await expect(
    page.getByTestId("reference-highlighted-snapshot"),
  ).toBeVisible();
  expect(await page.getByTestId("highlighted-snapshot").textContent()).toBe(
    await page.getByTestId("reference-highlighted-snapshot").textContent(),
  );
});

test("HighlightStream - stable line elements are not recreated as more lines stream in", async ({
  mount,
  page,
}) => {
  await mount(HighlightStreamStability);

  const firstLine = page
    .getByTestId("stream")
    .locator("[data-line='0']")
    .first();
  await expect(firstLine).toBeVisible();
  const handle = await firstLine.elementHandle();

  await page.getByTestId("append-lines").click();
  await expect(page.getByTestId("stream").locator("[data-line]")).toHaveCount(
    51,
  );

  expect(await handle?.evaluate((el) => el.isConnected)).toBe(true);
});

test("HighlightStream - a 64 KB single line streamed in chunks settles to Highlight's output", async ({
  mount,
  page,
}) => {
  test.setTimeout(30000);
  await mount(HighlightStreamStability);

  await page.getByTestId("stream-long-line").click();
  await expect(page.getByTestId("long-line-done")).toHaveText("true", {
    timeout: 20000,
  });
  await expect(page.getByTestId("long-line-reference")).toBeVisible();

  expect(
    await page.getByTestId("long-line-highlighted-snapshot").textContent(),
  ).toBe(await page.getByTestId("long-line-reference").textContent());
});

test("HighlightStream - closing a multi-line template literal re-tokenizes the earlier line", async ({
  mount,
  page,
}) => {
  await mount(HighlightStreamTemplateLiteral);

  const secondLine = page.getByTestId("stream").locator("[data-line='1']");
  await expect(secondLine).toHaveText("line two");
  await expect(secondLine.locator(".hljs-string")).toHaveText("line two");

  await page.getByTestId("close-template-literal").click();

  await expect(secondLine).toHaveText("line two done`;");
  await expect(secondLine.locator(".hljs-string")).toHaveText("line two done`");
});

test("HighlightStream - `done` hides the caret and fires on:done", async ({
  mount,
  page,
}) => {
  await mount(HighlightStream);

  const stream = page.getByTestId("stream");
  await page.getByTestId("append-chunk").click();
  await expect(stream.locator(".highlight-stream-caret")).toBeVisible();
  await expect(page.getByTestId("done-count")).toHaveText("0");

  await page.getByTestId("finish").click();
  await expect(stream.locator(".highlight-stream-caret")).toHaveCount(0);
  await expect(page.getByTestId("done-count")).toHaveText("1");
});

test("HighlightStream - marks aria-busy while streaming and announces completion", async ({
  mount,
  page,
}) => {
  await mount(HighlightStream);

  const stream = page.getByTestId("stream");
  const status = page.getByRole("status");
  await expect(stream).toHaveAttribute("aria-busy", "true");
  await expect(status).toHaveText("");

  await page.getByTestId("append-chunk").click();
  await expect(stream).toHaveAttribute("aria-busy", "true");
  await expect(status).toHaveText("");

  await page.getByTestId("finish").click();
  await expect(stream).toHaveAttribute("aria-busy", "false");
  await expect(status).toHaveText("Code finished streaming");
});

test("HighlightStream - a non-append edit reuses the session instead of restarting", async ({
  mount,
  page,
}) => {
  await mount(HighlightStreamRegenerate);

  await page.getByTestId("append-1").click();
  await page.getByTestId("append-2").click();
  await page.getByTestId("append-3").click();
  await expect(
    page.getByTestId("stream").locator("[data-line='2']"),
  ).toBeVisible();

  await page.getByTestId("regenerate").click();
  await expect(
    page.getByTestId("stream").locator("[data-line='1']"),
  ).toHaveText("const b = 222;");

  const streamedHighlighted = await page
    .getByTestId("highlighted-snapshot")
    .textContent();
  const referenceHighlighted = await page
    .getByTestId("reference-highlighted-snapshot")
    .textContent();
  expect(streamedHighlighted).toBe(referenceHighlighted);
});

test("HighlightStream sealing - text content stays byte-correct across sealed chunk boundaries", async ({
  mount,
  page,
}) => {
  await mount(HighlightStreamSealing);

  const streamRoot = page.getByTestId("stream");
  const stream = streamRoot.locator("code");

  await page.getByTestId("append-first").click(); // 300 lines: seals chunk 0 (lines 0-255)
  await expect(page.getByTestId("lines-sent")).toHaveText("300");
  await expect(streamRoot.locator("[data-line='299']")).toBeVisible();

  const expectedLine = (i: number) => `const x${i} = ${i}; // line ${i}`;
  const textAfterFirst = (await stream.textContent()) ?? "";
  const linesAfterFirst = textAfterFirst.split("\n");
  for (const i of [0, 1, 255, 256, 299]) {
    expect(linesAfterFirst[i]).toBe(expectedLine(i));
  }

  await page.getByTestId("append-second").click(); // 600 lines: seals chunk 1 (lines 256-511)
  await expect(page.getByTestId("lines-sent")).toHaveText("600");
  await expect(streamRoot.locator("[data-line='599']")).toBeVisible();

  const textAfterSecond = (await stream.textContent()) ?? "";
  const linesAfterSecond = textAfterSecond.split("\n");
  for (const i of [0, 255, 256, 511, 512, 599]) {
    expect(linesAfterSecond[i]).toBe(expectedLine(i));
  }
});

test("HighlightStream sealing - data-line indices are globally correct across sealed and unsealed regions", async ({
  mount,
  page,
}) => {
  await mount(HighlightStreamSealing);

  await page.getByTestId("append-first").click();
  await page.getByTestId("append-second").click();
  await expect(page.getByTestId("lines-sent")).toHaveText("600");

  const stream = page.getByTestId("stream");
  for (const i of [0, 100, 255, 256, 400, 511, 512, 599]) {
    // Each assertion is independent and cheap; sequential is clearer here.
    await expect(stream.locator(`[data-line='${i}']`)).toHaveText(
      `const x${i} = ${i}; // line ${i}`,
    );
  }
  // 600 committed lines plus one trailing empty preview line (code ends in "\n").
  await expect(stream.locator("[data-line]")).toHaveCount(601);
});

test("HighlightStream sealing - sealed chunk DOM nodes are never replaced by later streaming", async ({
  mount,
  page,
}) => {
  await mount(HighlightStreamSealing);

  const stream = page.getByTestId("stream");

  // Still unsealed (only 1 line sent) - not a meaningful stability claim yet.
  await expect(stream.locator("[data-line='0']")).toBeVisible();

  await page.getByTestId("append-first").click(); // seals chunk 0 (lines 0-255)
  await expect(page.getByTestId("lines-sent")).toHaveText("300");
  await expect(stream.locator("[data-line='10']")).toBeVisible();

  // Capture the DOM node for a line inside the now-sealed first chunk.
  const sealedLine = stream.locator("[data-line='10']");
  const handle = await sealedLine.elementHandle();
  expect(await handle?.evaluate((el) => el.textContent)).toBe(
    "const x10 = 10; // line 10",
  );

  await page.getByTestId("append-second").click(); // seals chunk 1 (lines 256-511)
  await expect(page.getByTestId("lines-sent")).toHaveText("600");

  // The line-10 element from before the second seal is untouched.
  expect(await handle?.evaluate((el) => el.isConnected)).toBe(true);
  expect(await handle?.evaluate((el) => el.textContent)).toBe(
    "const x10 = 10; // line 10",
  );
});

test("HighlightStream sealing - `done` still swaps to the canonical full render", async ({
  mount,
  page,
}) => {
  await mount(HighlightStreamSealing);

  await page.getByTestId("append-first").click();
  await page.getByTestId("append-second").click();
  await expect(page.getByTestId("lines-sent")).toHaveText("600");

  await page.getByTestId("finish").click();

  const stream = page.getByTestId("stream").locator("code");
  const reference = page.getByTestId("reference").locator("code");
  await expect(stream).toHaveText((await reference.textContent()) ?? "");
  // Svelte's `{@html}` leaves anchor comments in the reference; they carry
  // no content, and the stream view writes none.
  expect(withoutComments(await stream.innerHTML())).toBe(
    withoutComments(await reference.innerHTML()),
  );
  // The split-rendering markup (sealed chunks/data-line spans) is gone.
  expect(await page.getByTestId("stream").locator("[data-line]").count()).toBe(
    0,
  );
});

test("HighlightStream sealing - dispatched `highlight` payload matches Highlight's output for the same code", async ({
  mount,
  page,
}) => {
  await mount(HighlightStreamSealing);

  await page.getByTestId("append-first").click();
  await page.getByTestId("append-second").click();
  await expect(page.getByTestId("lines-sent")).toHaveText("600");
  // The `highlight` dispatch for the last line is synchronous with the same
  // repaint that renders it, so waiting for the line to appear guarantees
  // the snapshot below reflects that repaint (not a stale, earlier one).
  await expect(
    page.getByTestId("stream").locator("[data-line='599']"),
  ).toBeVisible();

  const streamedHighlighted = await page
    .getByTestId("highlighted-snapshot")
    .textContent();
  const referenceHighlighted = await page
    .getByTestId("reference-highlighted-snapshot")
    .textContent();

  // Pre-`done`, `highlighted` is the streaming (non-canonicalized) parse -
  // for this snippet (no multi-line lookahead constructs) it already
  // matches Highlight's canonical output byte-for-byte. Comparing the raw
  // dispatched strings (rather than rendered innerHTML) sidesteps Svelte's
  // own internal block-boundary comment markers, which differ between the
  // two components' unrelated template structures.
  expect(streamedHighlighted).toBe(referenceHighlighted);
});

test("HighlightStream virtualize - renders a bounded number of line nodes for a long-running stream", async ({
  mount,
  page,
}) => {
  await mount(HighlightStreamVirtualize);

  const stream = page.getByTestId("stream");
  await page.getByTestId("append-many").click();

  const renderedLines = stream.locator("[data-line]");
  await expect(renderedLines.first()).toBeVisible();

  const count = await renderedLines.count();
  // Same bound as HighlightVirtual's equivalent test: nowhere near the 2,000
  // (+1 trailing) lines streamed in, which is the point.
  expect(count).toBeGreaterThan(0);
  expect(count).toBeLessThan(200);
});

test("HighlightStream virtualize - dispatches windowchange with a bounded range", async ({
  mount,
  page,
}) => {
  await mount(HighlightStreamVirtualize);

  await expect(page.getByTestId("window-change-count")).not.toHaveText("0");

  await page.getByTestId("append-many").click();
  const renderedLines = page.getByTestId("stream").locator("[data-line]");
  await expect(renderedLines.first()).toBeVisible();

  const snapshot = JSON.parse(
    (await page.getByTestId("window-change-snapshot").textContent()) ?? "{}",
  ) as { start: number; end: number; lineCount: number };

  expect(snapshot.lineCount).toBe(2001);
  expect(snapshot.end - snapshot.start).toBeGreaterThan(0);
  // Same bound as the "renders a bounded number of line nodes" test: nowhere
  // near the 2,000+ lines streamed in, which is the point of virtualizing.
  expect(snapshot.end - snapshot.start).toBeLessThan(200);
});

test("HighlightStream virtualize - shows correct content at a scrolled position", async ({
  mount,
  page,
}) => {
  await mount(HighlightStreamVirtualize);

  const stream = page.getByTestId("stream");
  await page.getByTestId("append-many").click();
  await expect(stream.locator("[data-line='0']")).toHaveText(
    "const x0 = 0; // line 0",
  );

  await stream.evaluate((el) => {
    el.scrollTop = (el.scrollHeight - el.clientHeight) / 2;
  });

  let middleIndex = 0;
  await expect(async () => {
    const middleLine = await stream
      .locator("[data-line]")
      .first()
      .getAttribute("data-line");
    middleIndex = Number(middleLine);
    expect(middleIndex).toBeGreaterThan(100);
  }).toPass();

  await expect(stream.locator(`[data-line='${middleIndex}']`)).toHaveText(
    `const x${middleIndex} = ${middleIndex}; // line ${middleIndex}`,
  );
});

test("HighlightStream virtualize - scrollToLine scrolls a given line into the rendered window", async ({
  mount,
  page,
}) => {
  await mount(HighlightStreamVirtualize);

  const stream = page.getByTestId("stream");
  await page.getByTestId("append-many").click();
  await expect(stream.locator("[data-line]").first()).toBeVisible();

  await page.getByTestId("scroll-to-1000").click();
  await expect(stream.locator("[data-line='1000']")).toBeVisible();
});

test("HighlightStream virtualize - the caret only renders once the window reaches the live tail", async ({
  mount,
  page,
}) => {
  await mount(HighlightStreamVirtualize);

  const stream = page.getByTestId("stream");
  await page.getByTestId("append-many").click();
  await expect(stream.locator("[data-line]").first()).toBeVisible();

  // Scrolled to the top (default): the window doesn't reach the still-
  // streaming last line, so no caret renders anywhere.
  await expect(stream.locator(".highlight-stream-caret")).toHaveCount(0);

  await stream.evaluate((el) => {
    el.scrollTop = el.scrollHeight;
  });
  await expect(stream.locator(".highlight-stream-caret")).toBeVisible();
});

test("HighlightStream virtualize - autoScroll keeps the window pinned to the growing tail", async ({
  mount,
  page,
}) => {
  await mount(HighlightStreamVirtualize, { props: { autoScroll: true } });

  const stream = page.getByTestId("stream");
  await page.getByTestId("append-many").click();

  // The most recently completed line is visible without any manual
  // scrolling, and the caret (which only renders at the live tail) shows too.
  await expect(stream.locator("[data-line='1999']")).toBeVisible();
  await expect(stream.locator(".highlight-stream-caret")).toBeVisible();
});

test("HighlightStream virtualize - `done` hides the caret and fires on:done", async ({
  mount,
  page,
}) => {
  await mount(HighlightStreamVirtualize);

  const stream = page.getByTestId("stream");
  await page.getByTestId("append-few").click();
  await expect(stream.locator(".highlight-stream-caret")).toBeVisible();
  await expect(page.getByTestId("done-count")).toHaveText("0");

  await page.getByTestId("finish").click();
  await expect(stream.locator(".highlight-stream-caret")).toHaveCount(0);
  await expect(page.getByTestId("done-count")).toHaveText("1");
});

test("HighlightVirtual - renders a bounded number of line nodes for a 5,000-line document", async ({
  mount,
  page,
}) => {
  await mount(HighlightVirtual);

  const virtual = page.getByTestId("virtual");
  const renderedLines = virtual.locator("[data-line]");
  await expect(renderedLines.first()).toBeVisible();

  const count = await renderedLines.count();
  // viewport (300px) / a typical monospace line-height + 2*overscan(5) +
  // slack - nowhere near the 5,000 total lines, which is the point.
  expect(count).toBeGreaterThan(0);
  expect(count).toBeLessThan(200);

  await expect(virtual.locator("[data-line='0']")).toHaveText(
    "const x0 = 0; // line 0",
  );
});

test("HighlightVirtual - handles a 100,000-line document", async ({
  mount,
  page,
  browserName,
}) => {
  // Tokenizing 100k lines is CPU-heavy, and CI runs browsers in parallel,
  // so one browser keeps it from starving timing-sensitive tests. The
  // windowing logic is browser-independent; the 5,000-line tests above
  // cover every browser.
  test.skip(browserName !== "chromium", "CPU-heavy; Chromium covers it");
  // The first jump to the end tokenizes the whole document once.
  test.slow();
  await mount(HighlightVirtualLarge);

  const virtual = page.getByTestId("virtual");
  await expect(virtual.locator("[data-line='0']")).toBeVisible();
  await expect(page.getByTestId("window")).toContainText('"lineCount":100002');

  await page.getByTestId("to-end").click();
  const last = virtual.locator("[data-line='100001']");
  await expect(last).toBeVisible();
  await expect(last).toHaveText("]");
  await expect(virtual.locator("[data-line='100000']")).toContainText(
    "processed item 99999",
  );

  await page.getByTestId("to-middle").click();
  await expect(virtual.locator("[data-line='50001']")).toBeVisible();
  await expect(virtual.locator("[data-line='50001']")).toContainText(
    "processed item 50000",
  );
  // Still windowed: a couple dozen rows, not 100k.
  expect(await virtual.locator("[data-line]").count()).toBeLessThan(100);
});

test("HighlightVirtual - shows correct content at top, middle, and bottom of the scroll range", async ({
  mount,
  page,
}) => {
  await mount(HighlightVirtual);

  const virtual = page.getByTestId("virtual");
  await expect(virtual.locator("[data-line='0']")).toBeVisible();
  await expect(virtual.locator("[data-line='0']")).toHaveText(
    "const x0 = 0; // line 0",
  );

  await virtual.evaluate((el) => {
    el.scrollTop = (el.scrollHeight - el.clientHeight) / 2;
  });
  // `[data-line]` elements exist even before scrolling, so waiting on their
  // count alone would pass immediately without ever observing the
  // scroll-triggered repaint. Poll the first rendered index itself until it
  // reflects the new scroll position.
  let middleIndex = 0;
  await expect(async () => {
    const middleLine = await virtual
      .locator("[data-line]")
      .first()
      .getAttribute("data-line");
    middleIndex = Number(middleLine);
    expect(middleIndex).toBeGreaterThan(100);
  }).toPass();
  expect(middleIndex).toBeLessThan(4900);
  await expect(virtual.locator(`[data-line='${middleIndex}']`)).toHaveText(
    `const x${middleIndex} = ${middleIndex}; // line ${middleIndex}`,
  );

  await virtual.evaluate((el) => {
    el.scrollTop = el.scrollHeight;
  });
  await expect(virtual.locator("[data-line='4999']")).toHaveText(
    "const x4999 = 4999; // line 4999",
  );
});

test("HighlightVirtual - sizer height matches lineCount * measured line height", async ({
  mount,
  page,
}) => {
  await mount(HighlightVirtual);

  const virtual = page.getByTestId("virtual");
  await expect(virtual.locator("[data-line='0']")).toBeVisible();

  const { sizerHeight, lineHeight } = await virtual.evaluate((el) => {
    const sizer = el.querySelector(".shl-virtual-sizer");
    const line = el.querySelector("[data-line]");
    if (!sizer || !line) throw new Error("expected sizer and line elements");
    return {
      sizerHeight: sizer.getBoundingClientRect().height,
      lineHeight: line.getBoundingClientRect().height,
    };
  });

  expect(sizerHeight).toBeGreaterThan(0);
  expect(lineHeight).toBeGreaterThan(0);
  // Within 1px/line of rounding across 5,000 lines.
  expect(Math.abs(sizerHeight - 5000 * lineHeight)).toBeLessThan(5000);
});

test("HighlightVirtual - the scroll container carries the theme background across the whole scrollable area", async ({
  mount,
  page,
}) => {
  await mount(HighlightVirtual);

  const virtual = page.getByTestId("virtual");
  await expect(virtual.locator("[data-line='0']")).toBeVisible();
  await expect(virtual).toHaveClass(/hljs/);

  // atom-one-dark's `.hljs` background is #282c34.
  const bgAtTop = await virtual.evaluate(
    (el) => getComputedStyle(el).backgroundColor,
  );
  expect(bgAtTop).toBe("rgb(40, 44, 52)");

  await virtual.evaluate((el) => {
    el.scrollTop = el.scrollHeight;
  });
  await expect(virtual.locator("[data-line='4999']")).toBeVisible();
  const bgAfterScroll = await virtual.evaluate(
    (el) => getComputedStyle(el).backgroundColor,
  );
  expect(bgAfterScroll).toBe(bgAtTop);
});

test("HighlightVirtual - a consumer-provided `class` merges with (not replaces) the component's own scoped styles", async ({
  mount,
  page,
}) => {
  // Regression test: a static `class="shl-virtual"` attribute combined with
  // both a `class:hljs` directive and `{...$$restProps}` was silently
  // dropped by Svelte's class-merging, which meant *any* consumer passing
  // `class` (the normal way to theme/size the component) lost the
  // component's own layout CSS entirely (overflow, white-space, sizer/
  // window positioning) despite `hljs` itself surviving.
  await mount(HighlightVirtual, { props: { class: "consumer-class" } });

  const virtual = page.getByTestId("virtual");
  await expect(virtual.locator("[data-line='0']")).toBeVisible();
  await expect(virtual).toHaveClass(/consumer-class/);
  await expect(virtual).toHaveClass(/hljs/);
  await expect(virtual).toHaveClass(/shl-virtual/);

  const { overflow, whiteSpace } = await virtual.evaluate((el) => {
    const style = getComputedStyle(el);
    return { overflow: style.overflow, whiteSpace: style.whiteSpace };
  });
  expect(overflow).toBe("auto");
  expect(whiteSpace).toBe("pre");
});

test("HighlightVirtual - visible lines are separated by real newlines (selection/copy yields line breaks)", async ({
  mount,
  page,
}) => {
  await mount(HighlightVirtual);

  const virtual = page.getByTestId("virtual");
  await expect(virtual.locator("[data-line='0']")).toBeVisible();

  const windowText = await virtual.locator(".shl-virtual-window").textContent();
  expect(windowText ?? "").toContain(
    "const x0 = 0; // line 0\nconst x1 = 1; // line 1\n",
  );
});

test("HighlightVirtual - rebuilds and clamps scroll when `code` shrinks", async ({
  mount,
  page,
}) => {
  const component = await mount(HighlightVirtual);

  const virtual = page.getByTestId("virtual");
  await expect(virtual.locator("[data-line='0']")).toBeVisible();

  await virtual.evaluate((el) => {
    el.scrollTop = el.scrollHeight;
  });
  await expect(virtual.locator("[data-line='4999']")).toBeVisible();

  let shortCode = "";
  for (let i = 0; i < 20; i++) shortCode += `const y${i} = ${i};\n`;
  await component.update({ props: { code: shortCode } });

  await expect(virtual.locator("[data-line='19']")).toBeVisible();
  // 20 lines of content plus one trailing empty line (shortCode ends in "\n").
  await expect(virtual.locator("[data-line]")).toHaveCount(21);
  const scrollTop = await virtual.evaluate((el) => el.scrollTop);
  const scrollHeight = await virtual.evaluate((el) => el.scrollHeight);
  const clientHeight = await virtual.evaluate((el) => el.clientHeight);
  expect(scrollTop).toBeLessThanOrEqual(
    Math.max(0, scrollHeight - clientHeight),
  );
});

test("HighlightVirtual - the sizer's huge intrinsic height never inflates the surrounding page's scroll height", async ({
  mount,
  page,
}) => {
  // Regression test: the hidden line-height probe is `position: absolute`
  // with no `top`/`left` set, so it falls back to a "static position" -
  // computed from unclipped document flow. Without `position: relative` on
  // the component's own `<pre>`, the probe's containing block escaped past
  // it (which correctly clips *visually* via `overflow: auto`) all the way
  // up to the initial containing block, landing the probe near the sizer's
  // full, un-clipped-for-this-purpose height and inflating
  // `document.documentElement.scrollHeight` by the same amount - even
  // though `document.body.scrollHeight` stayed small and correct.
  await mount(HighlightVirtual);

  const virtual = page.getByTestId("virtual");
  await expect(virtual.locator("[data-line='0']")).toBeVisible();

  const documentElementScrollHeight = await page.evaluate(
    () => document.documentElement.scrollHeight,
  );

  // `documentElement.scrollHeight` is legitimately >= the viewport height
  // even when actual content is shorter (nothing to do with this bug), so
  // this isn't compared for exact equality against body.scrollHeight - the
  // meaningful assertion is the bound: the leak this test guards against
  // inflates it to roughly the sizer's full height (5,000 lines * a
  // per-line height that would need to be in the thousands of pixels to
  // reach this bound), many orders of magnitude past any real viewport.
  expect(documentElementScrollHeight).toBeLessThan(20_000);
});

test("HighlightVirtual - white-space: pre survives a consumer style override", async ({
  mount,
  page,
}) => {
  await mount(HighlightVirtual, {
    props: {
      style: "height: 300px; width: 600px; white-space: pre-wrap",
    },
  });

  const virtual = page.getByTestId("virtual");
  await expect(virtual.locator("[data-line='0']")).toBeVisible();
  const whiteSpace = await virtual.evaluate(
    (el) => getComputedStyle(el).whiteSpace,
  );
  expect(whiteSpace).toBe("pre");
});

test("HighlightVirtual - dispatches windowchange as the scrolled window moves", async ({
  mount,
  page,
}) => {
  await mount(HighlightVirtual);

  const virtual = page.getByTestId("virtual");
  await expect(virtual.locator("[data-line='0']")).toBeVisible();

  const initial = await page.getByTestId("window").textContent();
  expect(initial).not.toBe(JSON.stringify({ start: 0, end: 0, lineCount: 0 }));

  await virtual.evaluate((el) => {
    el.scrollTop = el.scrollHeight;
  });
  await expect(page.getByTestId("window")).not.toHaveText(initial ?? "");
});

test("HighlightVirtual - scrollToLine scrolls a given line into the rendered window", async ({
  mount,
  page,
}) => {
  await mount(HighlightVirtual);

  const virtual = page.getByTestId("virtual");
  await expect(virtual.locator("[data-line='0']")).toBeVisible();

  await page.getByTestId("scroll-to-2500").click();
  await expect(virtual.locator("[data-line='2500']")).toBeVisible();
});

test("HighlightVirtual - tokenizeAhead tokenizes the rest in idle time", async ({
  mount,
  page,
}) => {
  await mount(HighlightVirtual, { props: { tokenizeAhead: true } });

  const virtual = page.getByTestId("virtual");
  await expect(virtual.locator("[data-line='0']")).toBeVisible();
  // 5,000 lines plus the empty line after the trailing newline.
  await expect(page.getByTestId("tokenized")).toHaveText(
    '{"through":5001,"lineCount":5001}',
  );

  await page.getByTestId("scroll-to-2500").click();
  await expect(virtual.locator("[data-line='2500']")).toContainText(
    "line 2500",
  );
});

test("HighlightVirtual - tokenizes only on demand by default", async ({
  mount,
  page,
}) => {
  await mount(HighlightVirtual);

  const virtual = page.getByTestId("virtual");
  await expect(virtual.locator("[data-line='0']")).toBeVisible();
  await page.waitForTimeout(500);
  await expect(page.getByTestId("tokenized")).toHaveText(
    '{"through":0,"lineCount":0}',
  );
});

test("HighlightVirtual - windowchange fires after the new rows render", async ({
  mount,
  page,
}) => {
  await mount(HighlightVirtual);

  const virtual = page.getByTestId("virtual");
  await expect(virtual.locator("[data-line='0']")).toBeVisible();
  await page.getByTestId("scroll-to-2500").click();
  await expect(virtual.locator("[data-line='2500']")).toBeVisible();
  await virtual.evaluate((el) => {
    el.scrollTop += 900;
  });
  await expect(page.getByTestId("window")).not.toContainText('"start":2495');
  await expect(page.getByTestId("rows-ready")).toHaveText("true");
});

test("HighlightVirtual - scrollToLine align center puts the line mid-viewport", async ({
  mount,
  page,
}) => {
  await mount(HighlightVirtual);

  const virtual = page.getByTestId("virtual");
  await expect(virtual.locator("[data-line='0']")).toBeVisible();

  await page.getByTestId("center-2500").click();
  const line = virtual.locator("[data-line='2500']");
  await expect(line).toBeVisible();

  // The line's middle sits within one line height of the viewport's middle.
  const offset = await line.evaluate((el) => {
    const container = el.closest("pre") as HTMLElement;
    const box = container.getBoundingClientRect();
    const row = el.getBoundingClientRect();
    return {
      delta: Math.abs(row.top + row.height / 2 - (box.top + box.height / 2)),
      height: row.height,
    };
  });
  expect(offset.delta).toBeLessThanOrEqual(offset.height);
});

test("Typewriter - animates then settles to the full highlighted content", async ({
  mount,
  page,
}) => {
  await mount(Typewriter);

  const tw = page.getByTestId("tw");

  // Mid-animation, partial splits can duplicate open tags (e.g. `add` → `a` + `dd`).
  // Wait for `done` before asserting final highlighted structure.
  await expect(page.getByTestId("done")).toHaveText("1");

  await expect(tw.locator(".hljs-keyword").first()).toHaveText("const");
  await expect(tw.locator(".hljs-title.function_")).toHaveText("add");
  await expect(tw).toContainText(
    "const add = (a: number, b: number) => a + b;",
  );
});

test("Typewriter - ignores prefers-reduced-motion, animation is left to the consumer", async ({
  mount,
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });

  // Typewriter doesn't gate on prefers-reduced-motion itself, so at a slow
  // speed the content should still be mid-reveal (not instantly complete).
  await mount(Typewriter, { props: { speed: 1000 } });

  const tw = page.getByTestId("tw");
  await expect(page.getByTestId("done")).toHaveText("0");
  await expect(
    tw.locator(".typewriter-unit.typewriter-hidden").first(),
  ).toBeAttached();
  const blink = await tw
    .locator(".typewriter-unit.typewriter-caret")
    .evaluate((el) => getComputedStyle(el, "::before").animationName);
  expect(blink).not.toBe("none");
});

test("Typewriter - revealed DOM nodes stay connected across ticks (no per-tick rebuild)", async ({
  mount,
  page,
}) => {
  await mount(Typewriter, { props: { speed: 20 } });

  const tw = page.getByTestId("tw");
  const firstUnit = tw.locator(".typewriter-unit").first();
  await expect(firstUnit).toBeVisible();

  const handle = await firstUnit.elementHandle();
  // ~10 more ticks at 20ms each.
  await page.waitForTimeout(200);

  expect(await handle?.evaluate((el) => el.isConnected)).toBe(true);
});

test("Typewriter - pausing then resuming continues without restarting", async ({
  mount,
  page,
}) => {
  // Under CI parallel load Firefox's setInterval can run well slower than
  // `speed`, so a fixed 5s post-resume wait is enough to flake. Give the
  // remaining ticks room, and poll for progress instead of sleeping.
  test.setTimeout(20_000);

  await mount(Typewriter, { props: { speed: 15 } });

  const tw = page.getByTestId("tw");
  const revealed = tw.locator(".typewriter-unit:not(.typewriter-hidden)");
  const done = page.getByTestId("done");

  await expect.poll(async () => revealed.count()).toBeGreaterThan(0);
  await expect(done).toHaveText("0");
  await page.getByTestId("toggle-play").click(); // pause

  const pausedCount = await revealed.count();
  expect(pausedCount).toBeGreaterThan(0);
  const firstRevealed = await revealed.first().elementHandle();

  await page.waitForTimeout(150);
  // No progress while paused.
  expect(await revealed.count()).toBe(pausedCount);

  await page.getByTestId("toggle-play").click(); // resume
  await expect.poll(async () => revealed.count()).toBeGreaterThan(pausedCount);
  await expect(done).toHaveText("1", { timeout: 15_000 });

  // Same DOM node from before the pause: resume picked up where it left
  // off instead of re-tokenizing/rebuilding.
  expect(await firstRevealed?.evaluate((el) => el.isConnected)).toBe(true);
});

test("Typewriter - swapping `highlighted` mid-animation restarts cleanly", async ({
  mount,
  page,
}) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));

  await mount(Typewriter, { props: { speed: 15 } });

  const tw = page.getByTestId("tw");
  await page.waitForTimeout(120); // reveal some characters of the first snippet
  await page.getByTestId("swap-code").click();

  await expect(page.getByTestId("done")).toHaveText("1");
  await expect(tw.locator(".hljs-title.function_")).toHaveText("hello");
  await expect(tw).toContainText("function hello(name: string) {}");

  expect(errors).toEqual([]);
});

test('Typewriter - granularity="word" still completes and settles to the full content', async ({
  mount,
  page,
}) => {
  await mount(Typewriter, { props: { speed: 10, granularity: "word" } });

  const tw = page.getByTestId("tw");

  await expect(page.getByTestId("done")).toHaveText("1");

  await expect(tw.locator(".hljs-keyword").first()).toHaveText("const");
  await expect(tw.locator(".hljs-title.function_")).toHaveText("add");
  await expect(tw).toContainText(
    "const add = (a: number, b: number) => a + b;",
  );
});

test("Typewriter - dispatches progress and exposes bindable revealed/total", async ({
  mount,
  page,
}) => {
  await mount(Typewriter, { props: { speed: 15 } });

  const progress = page.getByTestId("progress");

  await expect.poll(async () => progress.textContent()).not.toMatch(/^0\//);

  const total = await progress
    .textContent()
    .then((text) => text?.split("/")[1]);
  await expect(progress).toHaveText(`${total}/${total}`, { timeout: 15_000 });
});

test("HighlightEditable - two instances share the same bound code", async ({
  mount,
  page,
}) => {
  await mount(HighlightEditableBinding);

  const second = page.getByTestId("second").locator("[contenteditable='true']");
  await expect(second).toHaveText("ab");

  await page.getByTestId("insert-first").click();
  await expect(second).toHaveText("abX");
});

test("createEditor - highlights and edits a plain element", async ({
  mount,
  page,
}) => {
  await mount(CreateEditor);

  const editor = page.locator("[contenteditable='true']");
  await expect(editor).toHaveText("const a = 1;");
  await expect(editor.locator(".hljs-keyword")).toHaveText("const");

  await editor.click();
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await page.keyboard.type("let b");
  await expect(editor).toHaveText("const a = 1;\nlet b");
  await expect(editor.locator(".hljs-keyword")).toHaveText(["const", "let"]);
  await expect(page.getByTestId("changes")).not.toHaveText("0");

  await page.keyboard.press("ControlOrMeta+z");
  await expect(editor).not.toContainText("let b");
});

test("createEditor - readonly blocks typing, deleting and undo", async ({
  mount,
  page,
}) => {
  await mount(CreateEditor);

  const editor = page.locator("[contenteditable='true']");
  await editor.click();
  await page.keyboard.press("End");
  await page.keyboard.type("2");
  await expect(editor).toHaveText("const a = 1;2");
  await expect(page.getByTestId("changes")).toHaveText("1");

  await page.getByTestId("lock").click();
  await editor.click();
  await page.keyboard.press("End");
  await page.keyboard.type("x");
  await page.keyboard.press("Backspace");
  await page.evaluate(() => document.execCommand("undo"));
  await expect(editor).toHaveText("const a = 1;2");
  await expect(page.getByTestId("changes")).toHaveText("1");
});

test("createEditor - readonly discards an IME composition", async ({
  mount,
  page,
}) => {
  await mount(CreateEditor);

  await page.getByTestId("lock").click();
  const editor = page.locator("[contenteditable='true']");
  await editor.click();
  await editor.evaluate((element) => {
    element.dispatchEvent(new CompositionEvent("compositionstart"));
    element.querySelector(".hljs-keyword")!.textContent = "constに";
    element.dispatchEvent(new CompositionEvent("compositionend"));
  });
  await expect(editor).toHaveText("const a = 1;");
  await expect(editor.locator(".hljs-keyword")).toHaveText("const");
  await expect(page.getByTestId("changes")).toHaveText("0");
});

test("createEditor - destroy removes the listeners", async ({
  mount,
  page,
}) => {
  await mount(CreateEditor);

  await page.getByTestId("destroy").click();
  const editor = page.locator("[contenteditable='true']");
  await editor.click();
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await expect(page.getByTestId("changes")).toHaveText("0");
});

test("FileTabs - renders a tab per file with the first active", async ({
  mount,
  page,
}) => {
  await mount(FileTabs);

  const tabs = page.getByRole("tab");
  await expect(tabs).toHaveCount(3);

  // The first file is active by default.
  await expect(page.getByRole("tab", { name: "App.svelte" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(page.getByTestId("active")).toHaveText("App.svelte");

  // The active file's code is shown in the panel.
  await expect(page.getByRole("tabpanel")).toContainText("const answer = 42;");
});

test("FileTabs - clicking a tab switches the active file and dispatches change", async ({
  mount,
  page,
}) => {
  await mount(FileTabs);

  await page.getByRole("tab", { name: "index.js" }).click();

  await expect(page.getByRole("tab", { name: "index.js" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(page.getByRole("tab", { name: "App.svelte" })).toHaveAttribute(
    "aria-selected",
    "false",
  );

  // The visual `active` class follows the selected tab.
  await expect(page.getByRole("tab", { name: "index.js" })).toHaveClass(
    /active/,
  );
  await expect(page.getByRole("tab", { name: "App.svelte" })).not.toHaveClass(
    /active/,
  );

  // The slot prop and the `change` event both reflect the new file.
  await expect(page.getByTestId("active")).toHaveText("index.js");
  await expect(page.getByTestId("last-change")).toHaveText("index.js");
  await expect(page.getByRole("tabpanel")).toContainText(
    "export default answer;",
  );
});

test("FileTabs - arrow keys move between tabs (roving tabindex)", async ({
  mount,
  page,
}) => {
  await mount(FileTabs);

  await page.getByRole("tab", { name: "App.svelte" }).focus();

  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "index.js" })).toBeFocused();
  await expect(page.getByTestId("active")).toHaveText("index.js");

  // Wraps from the last tab back to the first.
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "vite.config.js" })).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "App.svelte" })).toBeFocused();

  // ArrowLeft wraps the other way.
  await page.keyboard.press("ArrowLeft");
  await expect(page.getByRole("tab", { name: "vite.config.js" })).toBeFocused();
  await expect(page.getByTestId("active")).toHaveText("vite.config.js");
});

test("FileTabs - active tab background matches the highlighted code theme", async ({
  mount,
  page,
}) => {
  await mount(FileTabs);

  // atom-one-dark paints `.hljs` rgb(40, 44, 52). The active tab should match.
  const codeBackground = await page
    .locator(".hljs")
    .first()
    .evaluate((node) => getComputedStyle(node).backgroundColor);

  await expect(page.getByRole("tab", { selected: true })).toHaveCSS(
    "background-color",
    codeBackground,
  );
});

test("FileTabs - a stale initial active falls back to the first file", async ({
  mount,
  page,
}) => {
  await mount(FileTabs, { props: { initialActive: "nope.ts" } });

  await expect(page.getByRole("tab", { name: "App.svelte" })).toHaveAttribute(
    "aria-selected",
    "true",
  );

  const panel = page.getByRole("tabpanel");
  const labelledby = await panel.getAttribute("aria-labelledby");
  expect(labelledby).not.toBeNull();
  await expect(page.locator(`#${labelledby}`)).toHaveAttribute(
    "aria-selected",
    "true",
  );
});

test("FileTabs - removing the active file selects its neighbor", async ({
  mount,
  page,
}) => {
  await mount(FileTabs, { props: { initialActive: "index.js" } });

  await page.getByTestId("remove-active").click();

  await expect(page.getByTestId("active")).toHaveText("vite.config.js");
  await expect(
    page.getByRole("tab", { name: "vite.config.js" }),
  ).toHaveAttribute("aria-selected", "true");
  await expect(page.getByTestId("last-change")).toHaveText("vite.config.js");
  await expect(page.getByTestId("change-count")).toHaveText("1");
});

test("FileTabs - an empty files list omits aria-labelledby", async ({
  mount,
  page,
}) => {
  const messages: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") messages.push(message.text());
  });

  await mount(FileTabs);
  await page.getByTestId("clear-files").click();

  await expect(page.getByRole("tab")).toHaveCount(0);
  await expect(page.getByRole("tabpanel")).not.toHaveAttribute(
    "aria-labelledby",
  );
  expect(messages).toEqual([]);
});

test("FileTabs - the active tab scrolls into view when set programmatically", async ({
  mount,
  page,
}) => {
  const component = await mount(FileTabs, {
    props: { manyFiles: true, width: "300px" },
  });

  const lastTabName = "some-very-long-file-name-number-19.ts";

  await component.update({
    props: { manyFiles: true, width: "300px", initialActive: lastTabName },
  });

  const tablistBox = await page.locator(".tablist").boundingBox();
  const tabBox = await page
    .getByRole("tab", { name: lastTabName })
    .boundingBox();

  if (!tablistBox || !tabBox) {
    throw new Error("expected .tablist and the active tab to have layout");
  }

  expect(tabBox.x).toBeGreaterThanOrEqual(tablistBox.x - 1);
  expect(tabBox.x + tabBox.width).toBeLessThanOrEqual(
    tablistBox.x + tablistBox.width + 1,
  );
});

test("MarkdownStream - streams prose and two fences with the right languages", async ({
  mount,
  page,
}) => {
  await mount(MarkdownStream);

  await page.getByTestId("append-chunk").click();
  await page.getByTestId("append-chunk").click();
  await page.getByTestId("append-chunk").click();

  const container = page.getByTestId("markdown-stream");
  const fences = container.locator("pre");
  await expect(fences).toHaveCount(2);

  // typescript resolved for the first fence, not plaintext.
  await expect(fences.nth(0).locator(".hljs-keyword").first()).toHaveText(
    "const",
  );
  // python resolved for the second fence, not plaintext.
  await expect(fences.nth(1).locator(".hljs-string").first()).toHaveText(
    '"hi"',
  );

  const prose = container.locator(".shl-md-text");
  await expect(prose).toHaveCount(2);
  await expect(prose.nth(0)).toHaveText("Here is a reply.");
  await expect(prose.nth(1)).toHaveText("And a script.");
});

test("MarkdownStream - regeneration keeps earlier fence elements", async ({
  mount,
  page,
}) => {
  await mount(MarkdownStream);

  await page.getByTestId("append-chunk").click();
  await page.getByTestId("append-chunk").click();
  await page.getByTestId("append-chunk").click();

  const container = page.getByTestId("markdown-stream");
  const firstFenceHandle = await container
    .locator("pre")
    .nth(0)
    .elementHandle();

  await page.getByTestId("regenerate").click();

  expect(await firstFenceHandle?.evaluate((el) => el.isConnected)).toBe(true);
  await expect(container.locator("pre").nth(1)).toContainText('"hello, world"');
});

test("MarkdownStream - a complete done buffer highlights without a later text change", async ({
  mount,
  page,
}) => {
  await mount(MarkdownStream);
  await page.getByTestId("start-complete").click();

  const container = page.getByTestId("markdown-stream");
  await expect(container.locator("pre")).toHaveCount(1);
  await expect(container.locator(".hljs-keyword").first()).toHaveText(
    "function",
  );
});

test("MarkdownStream - unknown language falls back to plaintext without errors", async ({
  mount,
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));

  await mount(MarkdownStream);
  await page.getByTestId("start-unknown").click();

  const container = page.getByTestId("markdown-stream");
  await expect(container.locator("pre")).toHaveCount(1);
  await expect(container.locator("pre code")).toHaveText("custom text");
  expect(errors).toEqual([]);
});

test("MarkdownStream - caret only on the last open fence", async ({
  mount,
  page,
}) => {
  await mount(MarkdownStream);

  // First fence (ts) opens and closes within a single chunk; the second
  // (py) fence's closing fence hasn't arrived yet, so it's the only open
  // fence while streaming.
  await page.getByTestId("append-chunk").click();
  await page.getByTestId("append-chunk").click();

  const container = page.getByTestId("markdown-stream");
  await expect(container.locator("pre")).toHaveCount(2);
  await expect(container.locator(".highlight-stream-caret")).toHaveCount(1);
  await expect(
    container.locator("pre").nth(1).locator(".highlight-stream-caret"),
  ).toHaveCount(1);
});

test("HighlightDiff - renders a bounded number of rows with highlighted word diffs", async ({
  mount,
  page,
}) => {
  await mount(HighlightDiff, { props: { lineCount: 5000 } });

  const diff = page.getByTestId("diff");
  await expect(diff.locator(".shl-diff-del").first()).toBeVisible();
  // Folded, then virtualized: nowhere near 5,000 rows.
  expect(await diff.locator(".shl-diff-row").count()).toBeLessThan(60);
  await expect(diff.locator(".shl-diff-del .shl-diff-word").first()).toHaveText(
    "5",
  );
  await expect(diff.locator(".shl-diff-add .shl-diff-word").first()).toHaveText(
    "500",
  );
  await expect(diff.locator(".shl-diff-del .hljs-keyword").first()).toHaveText(
    "const",
  );

  // Expanding every fold stays virtualized.
  await diff.focus();
  await page.keyboard.press("e");
  await expect(diff.locator(".shl-diff-fold")).toHaveCount(0);
  expect(await diff.locator(".shl-diff-row").count()).toBeLessThan(60);
});

test("HighlightDiff - expands a fold on click", async ({ mount, page }) => {
  await mount(HighlightDiff);

  const diff = page.getByTestId("diff");
  const context = diff.locator(".shl-diff-context");
  const before = await context.count();
  await diff.locator("button.shl-diff-fold-label").first().click();
  await expect.poll(() => context.count()).toBeGreaterThan(before);
});

test("HighlightDiff - navigates changes and toggles the view from the keyboard", async ({
  mount,
  page,
}) => {
  await mount(HighlightDiff);

  const diff = page.getByTestId("diff");
  await diff.focus();
  await page.keyboard.press("n");
  await expect(page.getByTestId("navigate")).toHaveText("1/2");
  await expect(diff.locator(".shl-diff-current").first()).toBeVisible();
  await page.keyboard.press("n");
  await expect(page.getByTestId("navigate")).toHaveText("2/2");
  await page.keyboard.press("n");
  await expect(page.getByTestId("navigate")).toHaveText("1/2");

  await page.keyboard.press("v");
  await expect(page.getByTestId("view")).toHaveText("split");
  await expect(diff).toHaveClass(/shl-diff-split/);
});

test("HighlightDiff - keeps a split-view selection on one side", async ({
  mount,
  page,
}) => {
  await mount(HighlightDiff);

  const diff = page.getByTestId("diff");
  await diff.focus();
  await page.keyboard.press("v");
  await diff.locator(".shl-diff-code.shl-diff-side-old").first().click();
  await expect(diff).toHaveAttribute("data-select", "old");
  await diff.locator(".shl-diff-code.shl-diff-side-new").first().click();
  await expect(diff).toHaveAttribute("data-select", "new");
});

test("HighlightDiff - review reverts rejected changes", async ({
  mount,
  page,
}) => {
  await mount(HighlightDiff, { props: { review: true } });

  const diff = page.getByTestId("diff");
  await diff.locator(".shl-diff-reject").first().click();
  await expect(page.getByTestId("review-text")).toContainText("const x5 = 5;");
  await expect(page.getByTestId("review-text")).toContainText(
    "const changed = true;",
  );
  await expect(diff.locator(".shl-diff-rejected").first()).toBeVisible();

  await diff.locator(".shl-diff-actions button", { hasText: "Undo" }).click();
  await expect(page.getByTestId("review-text")).toContainText(
    "const x5 = 500;",
  );
});

test("HighlightDiff - streaming shows unreached lines as pending, not deleted", async ({
  mount,
  page,
}) => {
  await mount(HighlightDiff);

  for (let i = 0; i < 8; i++) {
    // Each click streams the next line, in order.
    await page.getByTestId("stream-line").click();
  }
  const stream = page.getByTestId("stream");
  await expect(stream.locator(".shl-diff-pending")).toContainText(
    "32 lines not reached yet",
  );
  await expect(stream.locator(".shl-diff-del")).toHaveCount(1);

  await page.getByTestId("stream-finish").click();
  await expect(stream.locator(".shl-diff-pending")).toHaveCount(0);
  await expect(stream.locator(".shl-diff-del")).toHaveCount(2);
});

test("HighlightDiff - streaming stops following after any reader scroll", async ({
  mount,
  page,
}) => {
  await mount(HighlightDiff, {
    props: {
      lineCount: 400,
      follow: true,
      streamStep: 100,
      streamContext: 1000,
    },
  });
  const body = page.getByTestId("stream").locator(".shl-diff-body");
  const scrollTop = () => body.evaluate((el) => el.scrollTop);

  // The first chunk mounts the stream; following starts with the next.
  await page.getByTestId("stream-line").click();
  await page.getByTestId("stream-line").click();
  await expect.poll(scrollTop).toBeGreaterThan(0);

  // Setting scrollTop is how a scrollbar drag, Page Up or a swipe
  // reaches the page: a scroll event with no wheel event.
  await body.evaluate((el) => {
    el.scrollTop = 0;
  });
  await page.getByTestId("stream-line").click();
  await page.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      ),
  );
  expect(await scrollTop()).toBe(0);
});

test("DiffView - measures its line height on mount", async ({
  mount,
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  // A page that sets its own row height, taller than the 18px DiffView
  // assumes until it measures.
  await page.addStyleTag({
    content: ".shl-diff-row { line-height: 30px !important; }",
  });
  await mount(DiffViewSlots);

  const view = page.getByTestId("view");
  await expect
    .poll(() =>
      view.evaluate((el) =>
        getComputedStyle(el).getPropertyValue("--shl-diff-line"),
      ),
    )
    .toBe("30px");
  expect(errors).toEqual([]);
});

test("DiffView - fills note and actions slots, with stats and a minimap", async ({
  mount,
  page,
}) => {
  await mount(DiffViewSlots);

  await expect(page.getByTestId("stats")).toContainText("+2");
  await expect(page.getByTestId("stats")).toContainText("2 changes");
  await expect(page.getByTestId("note")).toHaveText("Custom note");

  await page.getByTestId("action").first().click();
  await expect(page.getByTestId("clicked")).toHaveText("0");

  // Clicking the bottom of the minimap scrolls the view to the second change.
  const minimap = page.getByTestId("minimap");
  const box = await minimap.boundingBox();
  if (!box) throw new Error("minimap has no box");
  await page.mouse.click(box.x + box.width / 2, box.y + box.height - 4);
  await expect(
    page.getByTestId("view").locator(".shl-diff-del").last(),
  ).toContainText("let v280 = 280;");
  await expect(page.getByTestId("action").last()).toHaveText("act 1");
});

/**
 * Runs in the page: selects from the start of the row containing `from` to
 * the end of the row containing `to`, fires a copy event, and returns what
 * the diff put on the clipboard.
 */
function copyInPage({ from, to }: { from: string; to: string }) {
  const texts = [...document.querySelectorAll(".shl-diff-text")];
  const first = texts.find((el) => el.textContent?.includes(from));
  const last = texts.findLast((el) => el.textContent?.includes(to));
  if (!first || !last) throw new Error("rows not found");
  const range = document.createRange();
  range.setStart(first, 0);
  range.setEnd(last, last.childNodes.length);
  const selection = window.getSelection();
  selection?.removeAllRanges();
  selection?.addRange(range);
  const event = new ClipboardEvent("copy", {
    clipboardData: new DataTransfer(),
    bubbles: true,
    cancelable: true,
  });
  first.dispatchEvent(event);
  return event.clipboardData?.getData("text/plain") ?? "";
}

test("HighlightDiff - copies only the new text across a unified change", async ({
  mount,
  page,
}) => {
  await mount(HighlightDiff);

  const copied = await page.evaluate(copyInPage, {
    from: "const x4 = 4;",
    to: "const x6 = 6;",
  });
  expect(copied).toBe(
    [
      "const x4 = 4; // line 4",
      "const x5 = 500; // line 5",
      "const x6 = 6; // line 6",
    ].join("\n"),
  );
});

test("HighlightDiff - copies one side in split view", async ({
  mount,
  page,
}) => {
  await mount(HighlightDiff);

  const diff = page.getByTestId("diff");
  await diff.focus();
  await page.keyboard.press("v");
  await diff.locator(".shl-diff-code.shl-diff-side-old").first().click();
  const copied = await page.evaluate(copyInPage, {
    from: "const x4 = 4;",
    to: "const x6 = 6;",
  });
  expect(copied).toBe(
    [
      "const x4 = 4; // line 4",
      "const x5 = 5; // line 5",
      "const x6 = 6; // line 6",
    ].join("\n"),
  );
});

test("HighlightDiff - wraps long lines into taller rows without overlap", async ({
  mount,
  page,
}) => {
  await mount(HighlightDiff, { props: { wrap: true, longLine: true } });

  const diff = page.getByTestId("diff");
  const rows = diff.locator(".shl-diff-window > .shl-diff-row");
  await expect(rows.first()).toBeVisible();
  const boxes = await rows.evaluateAll((els) =>
    els.map((el) => {
      const r = el.getBoundingClientRect();
      return { top: r.top, bottom: r.bottom, height: r.height };
    }),
  );
  const lineHeight = Math.min(...boxes.map((b) => b.height));
  expect(Math.max(...boxes.map((b) => b.height))).toBeGreaterThan(
    lineHeight * 2,
  );
  for (let i = 1; i < boxes.length; i++) {
    expect(
      Math.abs((boxes[i]?.top ?? 0) - (boxes[i - 1]?.bottom ?? 0)),
    ).toBeLessThan(1);
  }
  await expect(diff.locator(".shl-diff-hbar-row")).toBeHidden();
});

test("HighlightDiff - renders every row of a small diff, so browser find works", async ({
  mount,
  page,
}) => {
  await mount(HighlightDiff, { props: { lineCount: 300 } });

  const diff = page.getByTestId("diff");
  await diff.focus();
  await page.keyboard.press("e");
  // 300 rows is under the "auto" threshold: all of them are in the DOM.
  await expect(diff.locator(".shl-diff-window > .shl-diff-row")).toHaveCount(
    302,
  );
  await expect(diff.getByText("// line 299")).toBeAttached();
});

test("HighlightDiff - virtualize forces either mode", async ({
  mount,
  page,
}) => {
  const forced = await mount(HighlightDiff, {
    props: { lineCount: 300, virtualize: true },
  });
  const diff = page.getByTestId("diff");
  await diff.focus();
  await page.keyboard.press("e");
  expect(
    await diff.locator(".shl-diff-window > .shl-diff-row").count(),
  ).toBeLessThan(60);

  await forced.update({ props: { lineCount: 300, virtualize: false } });
  await expect(diff.locator(".shl-diff-window > .shl-diff-row")).toHaveCount(
    302,
  );
});

test("DiffFileList - file path keeps its descenders when the page sets line-height: 1", async ({
  mount,
  page,
}) => {
  await page.addStyleTag({ content: TIGHT_LINE_HEIGHT });
  await mount(DiffFileList, { props: { count: 3 } });

  const overflow = await page
    .locator(".shl-diff-file-path")
    .evaluateAll(textOverflow);
  expect(overflow).toHaveLength(3);
  for (const px of overflow) expect(px).toBeLessThanOrEqual(0);
});

test("DiffFileList - mounts only files near the viewport, and unmounts far ones", async ({
  mount,
  page,
}) => {
  await mount(DiffFileList);

  const list = page.getByTestId("list");
  // A consumer class adds to the list's own classes instead of replacing them.
  await expect(list).toHaveClass(/shl-diff-file-list/);
  await expect(list).toHaveClass(/consumer-class/);
  await expect(list.locator(".shl-diff-file")).toHaveCount(300);
  await expect(list.locator(".shl-diff-file-body").first()).toBeVisible();
  const mountedAtTop = await list.locator(".shl-diff-file-body").count();
  expect(mountedAtTop).toBeLessThan(40);

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(
    list.locator(".shl-diff-file").last().locator(".shl-diff-file-body"),
  ).toBeVisible();
  expect(await list.locator(".shl-diff-file-body").count()).toBeLessThan(40);
  // The first file unmounted, keeping its height.
  await expect(
    list
      .locator(".shl-diff-file")
      .first()
      .locator(".shl-diff-file-placeholder"),
  ).toBeAttached();
});

test("DiffFileList - mounts every file with windowing none", async ({
  mount,
  page,
}) => {
  await mount(DiffFileList, { props: { count: 40, windowing: "none" } });

  await expect(
    page.getByTestId("list").locator(".shl-diff-file-body"),
  ).toHaveCount(40);
});

test("DiffFileList - keeps content still while scrolling up from a far jump", async ({
  mount,
  page,
}) => {
  // Twelve scroll steps, each waiting for the list to settle: about 4s in
  // Firefox and WebKit locally, more on a loaded CI runner.
  test.slow();
  await mount(DiffFileList);

  await page.getByTestId("jump-index").fill("250");
  await page.getByTestId("jump").click();
  const target = page.getByTestId("list").locator(".shl-diff-file").nth(250);
  await expect(target.locator(".shl-diff-file-body")).toBeVisible();

  // Files above the target were never measured, so they change height as
  // they mount. Scrolling up 900px must move the content exactly 900px.
  let checks = 0;
  for (let i = 0; i < 12; i++) {
    // Each step scrolls further up, in order.
    const moved = await page.evaluate(async () => {
      const header = [
        ...document.querySelectorAll(".shl-diff-file-header"),
      ].find((e) => e.getBoundingClientRect().top > 50);
      if (!header || window.scrollY < 1000) return null;
      const before = header.getBoundingClientRect().top;
      window.scrollBy(0, -900);
      // Wait for files to mount and the list to re-anchor: until the
      // header holds still for 5 frames, or 1s. A fixed 400ms wait per
      // step ran the test past its timeout on slow CI runners.
      const frame = () => new Promise((r) => requestAnimationFrame(r));
      const deadline = performance.now() + 1000;
      let last = Number.NaN;
      let still = 0;
      while (still < 5 && performance.now() < deadline) {
        await frame();
        const top = header.getBoundingClientRect().top;
        still = top === last ? still + 1 : 0;
        last = top;
      }
      return header.isConnected
        ? header.getBoundingClientRect().top - before
        : null;
    });
    if (moved === null) continue;
    checks++;
    expect(Math.abs(moved - 900)).toBeLessThan(2);
  }
  expect(checks).toBeGreaterThan(5);
});

test("DiffFileList - collapses files and fills the header slot", async ({
  mount,
  page,
}) => {
  await mount(DiffFileList, { props: { count: 5, customHeader: true } });

  const list = page.getByTestId("list");
  await expect(page.getByTestId("custom-path").first()).toHaveText(
    "src/file-0.js",
  );
  await expect(page.getByTestId("custom-stats").first()).toHaveText("+2");
  await page.getByTestId("custom-toggle").first().click();
  await expect(list.locator(".shl-diff-file").first()).toHaveClass(
    /shl-diff-file-collapsed/,
  );
  await expect(
    list.locator(".shl-diff-file").first().locator(".shl-diff-file-body"),
  ).toHaveCount(0);
});
