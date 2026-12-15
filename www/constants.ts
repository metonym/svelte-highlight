import type { ThemeModuleName, ThemeName } from "../scripts/utils/styles.ts";
import { buildInfo } from "./build-info.js" with { type: "macro" };

const info = buildInfo();

export const PKG_NAME = info.name;
export const PKG_VERSION = info.version;
export const PKG_HOMEPAGE = info.homepage;
export const PKG_REPO = info.repo;
export const TS = info.time;

// Featured theme on home and language pages.
export const THEME_NAME: ThemeName = "horizon-dark";
export const THEME_MODULE_NAME: ThemeModuleName = "horizonDark";
