import type { DeviceModuleServiceDefinition } from "@shared/device-core";

export const bmsServiceDefinitions: DeviceModuleServiceDefinition[] = [
  {
    key: "overview-query",
    description: {
      zh: "读取 BMS 簇状态和 SOH 指标。",
      en: "Load BMS cluster status and SOH metrics."
    },
    sharedCapabilities: ["sdk.platform", "device.session"]
  },
  {
    key: "alarm-query",
    description: {
      zh: "读取 BMS 告警和保护记录。",
      en: "Load BMS alarms and protection records."
    },
    sharedCapabilities: ["sdk.platform", "device.alarms"]
  }
];
