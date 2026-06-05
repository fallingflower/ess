import type { DeviceModulePageDefinition } from "@shared/device-core";

export const localemsPages: DeviceModulePageDefinition[] = [
  {
    key: "overview",
    title: { zh: "总览", en: "Overview" },
    description: { zh: "站级指标、运行状态和告警摘要。", en: "Site metrics, runtime status and alarm summary." },
    path: "/overview",
    platforms: ["desktop", "web"]
  },
  {
    key: "monitor",
    title: { zh: "监控", en: "Monitor" },
    description: { zh: "实时点表、状态趋势和设备视图。", en: "Live points, trends and device views." },
    path: "/monitor",
    platforms: ["desktop", "web"]
  },
  {
    key: "config",
    title: { zh: "配置", en: "Config" },
    description: { zh: "参数读取、编辑和发布。", en: "Parameter loading, editing and publishing." },
    path: "/config",
    platforms: ["desktop", "web"]
  }
];
