import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const groups = {
  "server-foundation": [
    "@shared/contracts",
    "@shared/device-core",
    "@shared/config-core",
    "@shared/protocol-core",
    "@shared/workspace-core",
    "@module/localems",
    "@module/bms",
    "@module/pcs",
    "@shared/module-catalog"
  ],
  foundation: [
    "@shared/contracts",
    "@shared/device-core",
    "@shared/config-core",
    "@shared/protocol-core",
    "@shared/workspace-core",
    "@shared/auth-core",
    "@shared/ai-core",
    "@shared/provider-registry",
    "@shared/sdk",
    "@shared/ui",
    "@shared/ui-business",
    "@shared/hmi",
    "@module/localems",
    "@module/bms",
    "@module/pcs",
    "@shared/module-catalog"
  ],
  apps: [
    "@app/server",
    "@app/web",
    "@app/desktop",
    "@app/agent"
  ],
  all: [
    "@shared/contracts",
    "@shared/device-core",
    "@shared/config-core",
    "@shared/protocol-core",
    "@shared/workspace-core",
    "@shared/auth-core",
    "@shared/ai-core",
    "@shared/provider-registry",
    "@shared/sdk",
    "@shared/ui",
    "@shared/ui-business",
    "@shared/hmi",
    "@module/localems",
    "@module/bms",
    "@module/pcs",
    "@shared/module-catalog",
    "@app/server",
    "@app/web",
    "@app/desktop",
    "@app/agent"
  ]
};

const workspaceDirs = {
  "@shared/contracts": "packages/contracts",
  "@shared/device-core": "packages/device-core",
  "@shared/config-core": "packages/config-core",
  "@shared/protocol-core": "packages/protocol-core",
  "@shared/workspace-core": "packages/workspace-core",
  "@shared/auth-core": "packages/auth-core",
  "@shared/ai-core": "packages/ai-core",
  "@shared/module-catalog": "packages/module-catalog",
  "@shared/provider-registry": "packages/provider-registry",
  "@shared/sdk": "packages/sdk",
  "@shared/ui": "packages/ui",
  "@shared/ui-business": "packages/ui-business",
  "@shared/hmi": "packages/hmi",
  "@module/localems": "modules/localems",
  "@module/bms": "modules/bms",
  "@module/pcs": "modules/pcs",
  "@app/server": "apps/server",
  "@app/web": "apps/web",
  "@app/desktop": "apps/desktop",
  "@app/agent": "apps/agent"
};

const [groupName, scriptName] = process.argv.slice(2);

if (!groupName || !scriptName) {
  console.error("Usage: node ./scripts/run-group.mjs <group-name> <script-name>");
  process.exit(1);
}

const workspaces = groups[groupName];

if (!workspaces) {
  console.error(`Unknown workspace group: ${groupName}`);
  process.exit(1);
}

function runWorkspaceScript(workspaceDir, scriptName) {
  if (process.platform === "win32") {
    return spawnSync("cmd.exe", ["/d", "/s", "/c", `npm run ${scriptName}`], {
      cwd: workspaceDir,
      stdio: "inherit"
    });
  }

  return spawnSync("npm", ["run", scriptName], {
    cwd: workspaceDir,
    stdio: "inherit"
  });
}

for (const workspace of workspaces) {
  const relativeDir = workspaceDirs[workspace];
  if (!relativeDir) {
    console.error(`Unknown workspace directory for: ${workspace}`);
    process.exit(1);
  }

  const workspaceDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", relativeDir);
  console.info(`[run-group] ${workspace} -> ${scriptName}`);
  const result = runWorkspaceScript(workspaceDir, scriptName);

  if (result.error) {
    console.error(`[run-group] failed to launch ${workspace}:`, result.error);
    process.exit(1);
  }

  if (typeof result.status === "number" && result.status !== 0) {
    process.exit(result.status ?? 1);
  }

  if (result.status === null && result.signal) {
    console.error(`[run-group] ${workspace} terminated by signal ${result.signal}`);
    process.exit(1);
  }
}
