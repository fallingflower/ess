import type { DeviceBusinessModule } from "@shared/device-core";
import { localemsAgentDriver } from "./agent/index.js";
import { localemsManifest } from "./manifest/module.js";
import { localemsModelDefinitions } from "./models/index.js";
import { localemsServiceDefinitions } from "./services/index.js";
import { getLocalemsServerSnapshot } from "./server/index.js";
import { localemsStoreDefinitions } from "./store/index.js";
import { localemsWorkflowDefinitions } from "./workflows/index.js";

export const localemsModule: DeviceBusinessModule = {
  manifest: localemsManifest,
  models: localemsModelDefinitions,
  services: localemsServiceDefinitions,
  stores: localemsStoreDefinitions,
  workflows: localemsWorkflowDefinitions,
  sharedPackages: [
    "@shared/device-core",
    "@shared/config-core",
    "@shared/protocol-core",
    "@shared/workspace-core"
  ],
  runtime: {
    serverSnapshot: getLocalemsServerSnapshot(),
    agentSummary: {
      driverKey: localemsAgentDriver.key,
      capabilities: [...localemsAgentDriver.capabilities]
    }
  }
};

export {
  getLocalemsServerSnapshot,
  localemsAgentDriver,
  localemsManifest
};
