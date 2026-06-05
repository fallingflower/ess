import type { DeviceBusinessModule } from "@shared/device-core";
import { pcsAgentDriver } from "./agent/index.js";
import { pcsManifest } from "./manifest/module.js";
import { pcsModelDefinitions } from "./models/index.js";
import { pcsServiceDefinitions } from "./services/index.js";
import { getPcsServerSnapshot } from "./server/index.js";
import { pcsStoreDefinitions } from "./store/index.js";
import { pcsWorkflowDefinitions } from "./workflows/index.js";

export const pcsModule: DeviceBusinessModule = {
  manifest: pcsManifest,
  models: pcsModelDefinitions,
  services: pcsServiceDefinitions,
  stores: pcsStoreDefinitions,
  workflows: pcsWorkflowDefinitions,
  sharedPackages: [
    "@shared/device-core",
    "@shared/config-core",
    "@shared/protocol-core"
  ],
  runtime: {
    serverSnapshot: getPcsServerSnapshot(),
    agentSummary: {
      driverKey: pcsAgentDriver.key,
      capabilities: [...pcsAgentDriver.capabilities]
    }
  }
};

export {
  getPcsServerSnapshot,
  pcsAgentDriver,
  pcsManifest
};
