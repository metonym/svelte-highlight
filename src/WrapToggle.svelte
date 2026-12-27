<script>
  import ToolbarButton from "./ToolbarButton.svelte";

  /** @type {import("./WrapToggle.svelte.d.ts").WrapToggleProps} */
  let {
    wrap = $bindable(),
    label = "Wrap",
    onclick,
    children,
    ...rest
  } = $props();

  // Not a `$bindable` fallback: that throws on `bind:wrap={undefined}`.
  const pressed = $derived(wrap ?? false);
</script>

<ToolbarButton
  {label}
  {pressed}
  onclick={(event) => {
    wrap = !pressed;
    onclick?.(event);
  }}
  {...rest}
>
  {#if children}
    {@render children({ wrap: pressed })}
  {:else}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width="16"
      height="16"
      fill="currentColor"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <path d="M4 6h24v2H4z"></path>
      <path
        d="M4 14h19.5a5.5 5.5 0 0 1 0 11h-4.672l2.586 2.586L20 29l-5-5 5-5 1.414 1.414L18.828 23H23.5a3.5 3.5 0 0 0 0-7H4z"
      ></path>
      <path d="M4 22h7v2H4z"></path>
    </svg>
  {/if}
</ToolbarButton>
