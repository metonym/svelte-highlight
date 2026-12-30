<script context="module">
  import { createStyleRegistry } from "./style-registry.js";

  const isBrowser = typeof document !== "undefined";

  // Identical styles across instances render one `<style>` tag.
  const styleRegistry = createStyleRegistry();
</script>

<script>
  import { onDestroy } from "svelte";
  import { dualStyle, scopeClassFor, scopeStyle } from "./scoped.js";
  import {
    dualPaletteSupportsStyle,
    lightFallbackStyle,
    paletteStyle,
  } from "./theme-style.js";

  /** @typedef {import("./theme.d.ts").ThemePalette} Palette */

  /**
   * Theme CSS (`svelte-highlight/styles/<theme>`) or a `ThemePalette`
   * (`svelte-highlight/themes/<theme>`, applied as inline vars).
   * @type {string | Palette | undefined}
   */
  export let theme = undefined;

  /**
   * Light theme; with `dark`, overrides `theme`. Same type as `dark`.
   * @type {string | import("./theme.d.ts").ThemePalette | undefined}
   */
  export let light = undefined;

  /**
   * Dark theme; pair with `light`.
   * @type {string | import("./theme.d.ts").ThemePalette | undefined}
   */
  export let dark = undefined;

  /**
   * `"auto"` | `"light"` | `"dark"` | a CSS selector that gates dark.
   * @type {"auto" | "light" | "dark" | string}
   */
  export let mode = "auto";

  /**
   * Wrapper class the scoped selectors target.
   * @type {string | undefined}
   */
  export let scopeClass = undefined;

  /**
   * CSP nonce for the injected `<style>` tag.
   * @type {string | undefined}
   */
  export let nonce = undefined;

  // Captured once so a consumer-supplied class is never overwritten.
  const hasOwnScopeClass = scopeClass !== undefined && scopeClass !== "";

  $: usingPair = light !== undefined && dark !== undefined;
  $: usingObjectPair =
    usingPair && typeof light === "object" && typeof dark === "object";
  $: usingObjectTheme =
    !usingPair && theme !== undefined && typeof theme === "object";

  $: hasTheme = theme !== undefined || usingPair;

  // TypeScript can't narrow `light`, `dark` and `theme` through the `$:`
  // flags above, so each branch casts to what its flag guarantees.
  $: if (!hasOwnScopeClass) {
    scopeClass = usingObjectPair
      ? scopeClassFor(
          `${/** @type {Palette} */ (light).name}::${/** @type {Palette} */ (dark).name}`,
        )
      : usingObjectTheme
        ? scopeClassFor(/** @type {Palette} */ (theme).name)
        : scopeClassFor(/** @type {string} */ (theme ?? `${light}${dark}`));
  }

  // <svelte:head> content; empty for a single ThemePalette (inline vars only).
  $: style = hasTheme
    ? usingObjectPair
      ? dualPaletteSupportsStyle(
          /** @type {string} */ (scopeClass),
          /** @type {Palette} */ (light),
          /** @type {Palette} */ (dark),
          mode,
          nonce,
        )
      : usingObjectTheme
        ? ""
        : usingPair
          ? dualStyle(
              /** @type {string} */ (light),
              /** @type {string} */ (dark),
              /** @type {string} */ (scopeClass),
              mode,
              nonce,
            )
          : scopeStyle(
              /** @type {string} */ (theme),
              /** @type {string} */ (scopeClass),
              nonce,
            )
    : "";

  // For an object pair: light-only baseline, upgraded by `style` where
  // light-dark() is supported.
  $: inlineStyle = usingObjectPair
    ? lightFallbackStyle(
        /** @type {Palette} */ (light),
        /** @type {Palette} */ (dark),
      )
    : usingObjectTheme
      ? paletteStyle(/** @type {Palette} */ (theme))
      : undefined;

  const token = Symbol();
  /** @type {string | undefined} */
  let registeredKey;
  /** @type {ReturnType<typeof styleRegistry.register> | undefined} */
  let registry;

  function unregister() {
    if (registry && registeredKey !== undefined) {
      styleRegistry.unregister(registeredKey, registry, token);
    }
  }

  $: {
    const key = style ? `${scopeClass}::${style}` : undefined;
    if (key !== registeredKey) {
      unregister();
      registeredKey = key;
      registry =
        isBrowser && key !== undefined
          ? styleRegistry.register(key, token)
          : undefined;
    }
  }

  $: owners = $registry ?? [];
  $: shouldRender = !isBrowser || owners[0] === token;

  onDestroy(unregister);
</script>

<svelte:head
  >{#if shouldRender}
    {@html style}
  {/if}</svelte:head
>

<div
  style={inlineStyle}
  {...$$restProps}
  class={$$restProps.class ?? scopeClass}
>
  <slot {scopeClass} />
</div>
