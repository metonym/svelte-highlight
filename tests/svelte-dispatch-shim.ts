/**
 * `svelte` as tests/svelte-dom.ts compiles it for components, with
 * `createEventDispatcher` wrapped so `onDispatch` sees each event.
 */
import { createEventDispatcher as create } from "svelte";

// eslint-disable-next-line no-restricted-syntax -- stands in for all of `svelte`
export * from "svelte";

interface DispatchState {
  nextInstance: number;
  onDispatch?: (id: number, type: string, detail: unknown) => void;
}

export function createEventDispatcher() {
  const state = (globalThis as { __svelteDom?: DispatchState })
    .__svelteDom as DispatchState;
  const id = state.nextInstance++;
  const dispatch = create();
  return (type: string, detail?: unknown, options?: unknown) => {
    state.onDispatch?.(id, type, detail);
    return dispatch(type, detail, options as never);
  };
}
