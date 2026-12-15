import { hydrate, mount } from "svelte";
import App from "./App.svelte";
import { findRoute, ROUTES } from "./routes.ts";

const route = findRoute(location.pathname) ?? ROUTES[0]!;
const { default: page } = await route.load();
const target = document.getElementById("app")!;

// The build prerenders each route; the dev server serves an empty shell.
(target.firstChild ? hydrate : mount)(App, { target, props: { route, page } });
