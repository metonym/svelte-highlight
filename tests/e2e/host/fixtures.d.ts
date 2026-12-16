// Written by build.ts: each tests/e2e/*.test.svelte, keyed by its name.
declare module "virtual:e2e-fixtures" {
  export const fixtures: Record<string, () => Promise<{ default: any }>>;
}
