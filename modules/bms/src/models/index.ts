import type { DeviceModuleModelDefinition } from "@shared/device-core";
import { bmsConfigProfile } from "./device.js";

export const bmsModelDefinitions: DeviceModuleModelDefinition[] = [
  {
    key: "cluster-health",
    description: {
      zh: "簇健康度、SOH 和保护状态模型。",
      en: "Cluster health, SOH and protection status model."
    }
  },
  {
    key: "config-profile",
    description: {
      zh: `配置模板 ${bmsConfigProfile.version}`,
      en: `Configuration profile ${bmsConfigProfile.version}`
    }
  }
];

export { bmsConfigProfile };
