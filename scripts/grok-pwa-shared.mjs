import { readFileSync } from "node:fs";
import { join } from "node:path";

export const OG_SITE_REL_PATH = "src/lib/og/site.json";

export function readOgSite(workspaceRoot) {
  try {
    const text = readFileSync(join(workspaceRoot, OG_SITE_REL_PATH), "utf8");
    const parsed = JSON.parse(text);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

export function siteHasCustomCard(site) {
  return Boolean(site && typeof site === "object" && site.card === "custom");
}
