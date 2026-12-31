<script module>
  import { createStyleRegistry } from "./style-registry.js";

  const isBrowser = typeof document !== "undefined";

  // Identical styles across instances render one `<style>` tag.
  const styleRegistry = createStyleRegistry();
</script>

<script>
  import { dualStyle, scopeClassFor, scopeStyle } from "./scoped.js";
  import {
    dualPaletteSupportsStyle,
    lightFallbackStyle,
    paletteStyle,
  } from "./theme-style.js";

  /** @typedef {import("./theme.d.ts").ThemePalette} Palette */

  /** @type {import("./HighlightStyle.svelte.d.ts").HighlightStyleProps} */
  const {
    theme,
    light,
    dark,
    mode = "auto",
    scopeClass: ownScopeClass,
    nonce,
    children,
    ...rest
  } = $props();

  const usingPair = $derived(light !== undefined && dark !== undefined);
  const usingObjectPair = $derived(
    usingPair && typeof light === "object" && typeof dark === "object",
  );
  const usingObjectTheme = $derived(
    !usingPair && theme !== undefined && typeof theme === "object",
  );

  const hasTheme = $derived(theme !== undefined || usingPair);

  // TypeScript can't narrow `light`, `dark` and `theme` through the flags
  // above, so each branch casts to what its flag guarantees.
  const scopeClass = $derived(
    ownScopeClass ||
      (usingObjectPair
        ? scopeClassFor(
            `${/** @type {Palette} */ (light).name}::${/** @type {Palette} */ (dark).name}`,
          )
        : usingObjectTheme
          ? scopeClassFor(/** @type {Palette} */ (theme).name)
          : scopeClassFor(/** @type {string} */ (theme ?? `${light}${dark}`))),
  );

  // <svelte:head> content; empty for a single ThemePalette (inline vars only).
  const style = $derived(
    hasTheme
      ? usingObjectPair
        ? dualPaletteSupportsStyle(
            scopeClass,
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
                scopeClass,
                mode,
                nonce,
              )
            : scopeStyle(/** @type {string} */ (theme), scopeClass, nonce)
      : "",
  );

  // For an object pair: light-only baseline, upgraded by `style` where
  // light-dark() is supported.
  const inlineStyle = $derived(
    usingObjectPair
      ? lightFallbackStyle(
          /** @type {Palette} */ (light),
          /** @type {Palette} */ (dark),
        )
      : usingObjectTheme
        ? paletteStyle(/** @type {Palette} */ (theme))
        : undefined,
  );

  const token = Symbol();
  /** @type {ReturnType<typeof styleRegistry.register> | undefined} */
  let registry = $state.raw();

  // A pre effect also runs before the first render, so hydration finds the
  // server's `<style>` tag.
  $effect.pre(() => {
    if (!style) {
      registry = undefined;
      return;
    }
    const key = `${scopeClass}::${style}`;
    const owners = styleRegistry.register(key, token);
    registry = owners;
    return () => styleRegistry.unregister(key, owners, token);
  });

  const shouldRender = $derived(!isBrowser || $registry?.[0] === token);
</script>

<svelte:head
  >{#if shouldRender}
    {@html style}
  {/if}</svelte:head
>

<div style={inlineStyle} {...rest} class={rest.class ?? scopeClass}>
  {@render children?.({ scopeClass })}
</div>
