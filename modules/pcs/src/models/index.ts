import type { DeviceModuleModelDefinition } from "@shared/device-core";
import { pcsConfigProfile } from "./device.js";

export const pcsModelDefinitions: DeviceModuleModelDefinition[] = [
  {
    key: "power-state",
    description: {
      zh: "有功、无功和运行模式模型。",
      en: "Active power, reactive power and operating mode model."
    }
  },
  {
    key: "config-profile",
    description: {
      zh: `配置模板 ${pcsConfigProfile.version}`,
      en: `Configuration profile ${pcsConfigProfile.version}`
    }
  }
];

export { pcsConfigProfile };
