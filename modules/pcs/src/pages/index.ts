import type { DeviceModulePageDefinition } from "@shared/device-core";

export const pcsPages: DeviceModulePageDefinition[] = [
  {
    key: "overview",
    title: { zh: "总览", en: "Overview" },
    description: { zh: "功率趋势、运行模式和状态摘要。", en: "Power trends, mode and status summary." },
    path: "/overview",
    platforms: ["desktop", "web"]
  },
  {
    key: "control",
    title: { zh: "控制", en: "Control" },
    description: { zh: "功率控制和运行模式切换。", en: "Power control and operating mode switch." },
    path: "/control",
    platforms: ["desktop", "web"]
  }
];
