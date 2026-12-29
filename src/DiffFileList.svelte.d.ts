import type { Component, Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import type { FilePatch } from "./diff-edits";
import type { LanguageType } from "./languages";

/** One file in a `DiffFileList`: a parsed patch, or two texts. */
export interface DiffFile {
  /** Stable identity across updates. @default index + paths */
  key?: string | undefined;
  path: string;
  oldPath?: string | undefined;
  status?: "modified" | "added" | "deleted" | "renamed" | "binary" | undefined;
  /** A file from `parsePatch`. Takes precedence over `before`/`after`. */
  patch?: FilePatch | undefined;
  before?: string | undefined;
  after?: string | undefined;
  /** Skips `languageFor` for this file. */
  language?: LanguageType<string> | undefined;
}

export interface DiffFileHeaderProps {
  file: DiffFile;
  index: number;
  /** From the patch, or once the file has mounted. */
  stats: { additions: number; deletions: number; changes: number } | undefined;
  collapsed: boolean;
  toggle: () => void;
}

export type DiffFileListProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  files: DiffFile[];
  /** @default "unified" */
  view?: "unified" | "split" | undefined;
  /** @default 3 */
  context?: number | undefined;
  /** @default true */
  wordDiff?: boolean | undefined;
  /** @default false */
  ignoreWhitespace?: boolean | undefined;
  /** @default false */
  wrap?: boolean | undefined;
  /** @default false */
  review?: boolean | undefined;
  /**
   * `"colorblind"` uses blue and orange instead of green and red.
   * @default "default"
   */
  palette?: "default" | "colorblind" | undefined;

  /**
   * Tallest a file's diff grows before it scrolls on its own, in pixels.
   * `null` shows every file in full.
   * @default 640
   */
  maxHeight?: number | null | undefined;

  /**
   * Picks a language for a path. The default loads one by file extension
   * (see `languageNameForPath`) the first time the file mounts.
   */
  languageFor?:
    | ((
        path: string,
      ) =>
        | LanguageType<string>
        | Promise<LanguageType<string> | undefined>
        | undefined)
    | undefined;

  /**
   * `"windowed"` mounts files near the viewport and unmounts far ones,
   * keeping their height. `"lazy"` never unmounts. `"none"` mounts every
   * file up front, for printing or browser find on short lists.
   * @default "windowed"
   */
  windowing?: "windowed" | "lazy" | "none" | undefined;

  /** How far outside the viewport a file mounts. @default "1500px 0px" */
  rootMargin?: string | undefined;

  /** The scrolling element, if the list isn't in the page's scroll. @default null */
  root?: Element | null | undefined;

  /** Collapse a file by clicking its header. @default true */
  collapsible?: boolean | undefined;

  /** Replaces a file's header. */
  header?: Snippet<[props: DiffFileHeaderProps]> | undefined;
};

declare const DiffFileList: Component<
  DiffFileListProps,
  {
    /** Scroll a file's header into view, mounting it first. */
    scrollToFile(index: number, options?: ScrollIntoViewOptions): Promise<void>;
  }
>;
type DiffFileList = ReturnType<typeof DiffFileList>;
export default DiffFileList;
