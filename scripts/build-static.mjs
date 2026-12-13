// Static export for GitHub Pages: API routes and the owner-lock middleware can't be
// exported, so they are moved aside for the build and always restored afterwards.
import { execSync } from "node:child_process";
import { existsSync, renameSync, writeFileSync } from "node:fs";

const api = "src/app/api";
const parked = ".api-parked";
const mw = "src/middleware.ts";
const mwParked = ".api-parked-middleware.ts";
if (existsSync(api)) renameSync(api, parked);
if (existsSync(mw)) renameSync(mw, mwParked);
try {
  execSync("next build", { stdio: "inherit", env: { ...process.env, STATIC_EXPORT: "1", NEXT_TELEMETRY_DISABLED: "1" } });
  writeFileSync("out/.nojekyll", "");
} finally {
  if (existsSync(parked)) renameSync(parked, api);
  if (existsSync(mwParked)) renameSync(mwParked, mw);
}
