import type { DeviceModuleStoreDefinition } from "@shared/device-core";

export const pcsStoreDefinitions: DeviceModuleStoreDefinition[] = [
  {
    key: "power-control-store",
    description: {
      zh: "功率指令、模式状态和写入反馈。",
      en: "Power commands, mode status and write feedback."
    }
  }
];
