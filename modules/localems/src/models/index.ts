import type { DeviceModuleModelDefinition } from "@shared/device-core";
import { localemsConfigProfile } from "./device.js";

export const localemsModelDefinitions: DeviceModuleModelDefinition[] = [
  {
    key: "cluster-state",
    description: {
      zh: "站级状态、簇级指标和拓扑视图模型。",
      en: "Site state, cluster metrics and topology view model."
    }
  },
  {
    key: "config-profile",
    description: {
      zh: `配置模板 ${localemsConfigProfile.version}`,
      en: `Configuration profile ${localemsConfigProfile.version}`
    }
  }
];

export { localemsConfigProfile };
