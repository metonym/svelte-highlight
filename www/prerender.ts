import { render } from "svelte/server";
import App from "./App.svelte";
import { ROUTES, type Route } from "./routes.ts";

export { ROUTES };

export async function renderRoute(route: Route) {
  const { default: page } = await route.load();
  return render(App, { props: { route, page } });
}
