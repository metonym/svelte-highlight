// CodeWindow shares its `title || label` with the code block inside it, so
// the block's scrollable region takes the window's name. The block keeps the
// only tab stop; a second, focusable wrapper would scroll nothing.
//
// This module imports nothing, so components call `getContext` and
// `setContext` themselves with the key.

/**
 * Context key for the CodeWindow's `CodeRegion`. Its `label` is a getter, so
 * blocks follow the window's current props.
 */
export const CODE_REGION = Symbol("svelte-highlight:code-region");
