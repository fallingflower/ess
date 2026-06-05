import type { DeviceBusinessModule } from "@shared/device-core";
import { bmsAgentDriver } from "./agent/index.js";
import { bmsManifest } from "./manifest/module.js";
import { bmsModelDefinitions } from "./models/index.js";
import { bmsServiceDefinitions } from "./services/index.js";
import { getBmsServerSnapshot } from "./server/index.js";
import { bmsStoreDefinitions } from "./store/index.js";
import { bmsWorkflowDefinitions } from "./workflows/index.js";

export const bmsModule: DeviceBusinessModule = {
  manifest: bmsManifest,
  models: bmsModelDefinitions,
  services: bmsServiceDefinitions,
  stores: bmsStoreDefinitions,
  workflows: bmsWorkflowDefinitions,
  sharedPackages: [
    "@shared/device-core",
    "@shared/config-core",
    "@shared/protocol-core"
  ],
  runtime: {
    serverSnapshot: getBmsServerSnapshot(),
    agentSummary: {
      driverKey: bmsAgentDriver.key,
      capabilities: [...bmsAgentDriver.capabilities]
    }
  }
};

export {
  bmsAgentDriver,
  bmsManifest,
  getBmsServerSnapshot
};
