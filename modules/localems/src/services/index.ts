import type { DeviceModuleServiceDefinition } from "@shared/device-core";

export const localemsServiceDefinitions: DeviceModuleServiceDefinition[] = [
  {
    key: "overview-query",
    description: {
      zh: "拉取 LocalEMS 总览、指标和告警摘要。",
      en: "Fetch LocalEMS overview, metrics and alarm summary."
    },
    sharedCapabilities: ["sdk.platform", "device.session"]
  },
  {
    key: "config-query",
    description: {
      zh: "读取配置模板和当前参数。",
      en: "Load configuration profile and current parameters."
    },
    sharedCapabilities: ["config.profile", "device.parameters"]
  }
];
