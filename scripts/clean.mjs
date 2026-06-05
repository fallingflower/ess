import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scope = process.argv[2] ?? "all";
const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const targetsByScope = {
  all: [
    "apps/desktop/dist-electron",
    "apps/desktop/dist-renderer",
    "apps/desktop/release",
    "apps/desktop/release-slim",
    "apps/web/dist",
    "apps/server/dist",
    "apps/agent/dist",
    "packages/contracts/dist",
    "packages/device-core/dist",
    "packages/config-core/dist",
    "packages/protocol-core/dist",
    "packages/workspace-core/dist",
    "packages/auth-core/dist",
    "packages/ai-core/dist",
    "packages/module-catalog/dist",
    "packages/provider-registry/dist",
    "packages/sdk/dist",
    "packages/ui/dist",
    "packages/ui-business/dist",
    "packages/hmi/dist",
    "modules/localems/dist",
    "modules/bms/dist",
    "modules/pcs/dist"
  ],
  "desktop-build": [
    "apps/desktop/dist-electron",
    "apps/desktop/dist-renderer"
  ]
};

const targets = targetsByScope[scope];

if (!targets) {
  console.error(`Unknown clean scope: ${scope}`);
  process.exit(1);
}

for (const relativeTarget of targets) {
  const absoluteTarget = path.join(rootDir, relativeTarget);
  await fs.rm(absoluteTarget, { recursive: true, force: true });
  console.info(`cleaned ${relativeTarget}`);
}
