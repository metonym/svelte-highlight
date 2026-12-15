// A Bun macro: it runs while the site builds, and the bundle keeps only
// what it returns.
import pkg from "../package.json" with { type: "json" };

const GIT_URL = /^git\+|\.git$/g;

export function buildInfo() {
  return {
    name: pkg.name,
    version: pkg.version,
    homepage: pkg.homepage,
    repo: pkg.repository.url.replace(GIT_URL, ""),
    // The build sets it once, so the prerendered pages and the bundle
    // that hydrates them show the same time.
    time: process.env.SITE_BUILD_TIME ?? new Date().toLocaleString(),
  };
}
