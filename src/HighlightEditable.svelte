<script module>
  let instanceCount = 0;
  function nextInstanceId() {
    return ++instanceCount;
  }
</script>

<script>
  import { onMount, untrack } from "svelte";
  import { createEditor, prerenderEditor } from "./editable.js";

  /** @type {import("./HighlightEditable.svelte.d.ts").HighlightEditableProps} */
  let {
    language,
    code = $bindable(),
    tabSize = 2,
    historyLimit = 200,
    readonly = false,
    engine = "dom",
    theme,
    label = "Code editor",
    onchange,
    onblur,
    onhistory,
    ...rest
  } = $props();

  const instanceId = nextInstanceId();

  /** @type {HTMLElement} */
  let element;

  /** @type {ReturnType<typeof createEditor> | undefined} */
  let editor;

  // Tracks `code` so parent updates vs local edits can be distinguished.
  let internalCode = untrack(() => code ?? "");

  // The first paint's markup, rendered on the server too, so the code has its
  // colors before hydration. The editor keeps it rather than repainting.
  // Never reassigned: the editor owns the element's content after mount.
  const prerendered = untrack(() => prerenderEditor(language, internalCode));

  onMount(() => {
    const created = createEditor(element, {
      language,
      code: internalCode,
      tabSize,
      historyLimit,
      readonly,
      engine,
      theme,
      instanceId,
      prerendered,
      onChange: (value) => {
        internalCode = value;
        code = value;
        onchange?.({ code: value });
      },
      onHistory: (snapshot) => onhistory?.(snapshot),
      onBlur: (value) => onblur?.({ code: value }),
    });
    editor = created;
    return () => created.destroy();
  });

  $effect(() => {
    const settings = {
      language,
      tabSize,
      historyLimit,
      readonly,
      engine,
      theme,
    };
    untrack(() => editor?.update(settings));
  });

  $effect(() => {
    const value = code ?? "";
    if (value === internalCode) return;
    internalCode = value;
    untrack(() => editor?.syncCode(value));
  });

  export function undo() {
    editor?.undo();
  }

  export function redo() {
    editor?.redo();
  }

  export function focus() {
    editor?.focus();
  }

  export function selectAll() {
    editor?.selectAll();
  }

  /** @param {string} text */
  export function insert(text) {
    editor?.insert(text);
  }

  export function indent() {
    editor?.indent();
  }

  export function outdent() {
    editor?.outdent();
  }

  /** @param {string} value */
  export function setCode(value) {
    editor?.setCode(value);
  }

  export function clear() {
    editor?.clear();
  }

  export function canUndo() {
    return editor?.canUndo() ?? false;
  }

  export function canRedo() {
    return editor?.canRedo() ?? false;
  }

  /**
   * The engine on screen. `"css-highlights"` once it paints. `"dom"`
   * before mount, where `CSS.highlights` is missing, while the color
   * resolver loads, and while that load has failed.
   */
  export function resolvedEngine() {
    return editor?.resolvedEngine() ?? "dom";
  }
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_to_interactive_role -->
<pre
  style:overflow-x="var(--overflow-x, auto)"
  style:border-radius="var(--border-radius, 0)"
  {...rest}><code
    bind:this={element}
    class:hljs={true}
    contenteditable={readonly ? "false" : "true"}
    spellcheck="false"
    tabindex="0"
    role="textbox"
    aria-multiline="true"
    aria-readonly={readonly ? "true" : undefined}
    aria-label={label}>{@html prerendered.html}</code
  ></pre>

<style>
  code {
    outline: none;
  }

  code:focus {
    outline: var(--outline-width, 2px) solid var(--outline-color, #4589ff);
    outline-offset: var(--outline-offset, -2px);
  }
</style>
