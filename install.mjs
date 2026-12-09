import { execFileSync } from "node:child_process";
import { copyFileSync, cpSync, existsSync, mkdtempSync, renameSync, rmSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

const home = resolve(process.env.HERDR_APP_HOME || join(homedir(), ".config", "herdr-app"));
const source = process.argv[2] ?? (existsSync(join(home, "mods", "sheet-tabs", "main.js")) ? "sheet-tabs" : "tabs");
if (process.argv.length > 3 || !["sheet-tabs", "tabs"].includes(source)) {
  console.error("Usage: node install.mjs [sheet-tabs|tabs]");
  process.exit(1);
}
const stockTabs = join(home, "mods", source);
const destination = join(home, "mods", "opencode-tabs");

if (existsSync(destination)) {
  console.error(`A mod already exists at ${destination}. Move it aside before installing.`);
  process.exit(1);
}
if (!existsSync(join(stockTabs, "main.js"))) {
  console.error(`Herdr's built-in tabs mod was not found at ${stockTabs}. Open Herdr once and try again.`);
  process.exit(1);
}

const staging = mkdtempSync(join(home, ".opencode-tabs-"));
try {
  cpSync(stockTabs, staging, { recursive: true });
  renameSync(join(staging, "main.js"), join(staging, "stock-tabs.js"));
  for (const file of ["main.js", "mod.json", "session-names.mjs"]) {
    copyFileSync(new URL(`./src/${file}`, import.meta.url), join(staging, file));
  }
  execFileSync("herdr-app", ["check", staging], {
    env: { ...process.env, HERDR_APP_HOME: home },
    stdio: "inherit",
  });
  renameSync(staging, destination);
  console.log(`Installed ${destination}. Use "opencode-tabs" in place of "${source}" in a custom layout.`);
} finally {
  rmSync(staging, { recursive: true, force: true });
}
