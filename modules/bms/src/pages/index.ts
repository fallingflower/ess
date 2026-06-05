import type { DeviceModulePageDefinition } from "@shared/device-core";

export const bmsPages: DeviceModulePageDefinition[] = [
  {
    key: "overview",
    title: { zh: "总览", en: "Overview" },
    description: { zh: "簇级状态和 SOH 指标。", en: "Cluster state and SOH metrics." },
    path: "/overview",
    platforms: ["desktop", "web"]
  },
  {
    key: "alarms",
    title: { zh: "告警", en: "Alarms" },
    description: { zh: "故障、保护和事件列表。", en: "Fault, protection and event list." },
    path: "/alarms",
    platforms: ["desktop", "web"]
  }
];
