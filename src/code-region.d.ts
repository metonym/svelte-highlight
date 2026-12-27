/** What a `CodeWindow` shares with the code block inside it. */
export interface CodeRegion {
  /** The window's `title` or `label`. */
  readonly label: string | undefined;
}

/** Context key for the `CodeWindow`'s `CodeRegion`. */
export declare const CODE_REGION: unique symbol;
