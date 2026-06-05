import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pnpmStoreDir = path.join(rootDir, "node_modules", ".pnpm");
const typescriptEntry = fs
  .readdirSync(pnpmStoreDir)
  .find((entry) => entry.startsWith("typescript@"));

if (!typescriptEntry) {
  console.error("Unable to locate a workspace TypeScript installation.");
  process.exit(1);
}

const tscPath = path.join(
  pnpmStoreDir,
  typescriptEntry,
  "node_modules",
  "typescript",
  "lib",
  "tsc.js"
);

const result = spawnSync(process.execPath, [tscPath, ...process.argv.slice(2)], {
  cwd: process.cwd(),
  stdio: "inherit"
});

process.exit(result.status ?? 1);
