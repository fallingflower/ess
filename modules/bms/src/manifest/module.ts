import type { DeviceModuleManifest } from "@shared/device-core";
import { bmsPages } from "../pages/index.js";
import { bmsPermissions } from "./permissions.js";

export const bmsManifest: DeviceModuleManifest = {
  meta: {
    id: "bms",
    title: "BMS",
    accent: "green",
    status: "planned",
    transport: "tcp",
    subtitle: {
      zh: "电池管理系统",
      en: "Battery management system"
    },
    description: {
      zh: "簇级状态、保护策略、告警链路和诊断分析模块。",
      en: "Business module for cluster state, protection strategy, alarms and diagnostics."
    },
    tags: {
      zh: ["状态", "保护", "诊断"],
      en: ["Status", "Protection", "Diagnostics"]
    },
    defaultConnection: {
      protocol: "TCP Gateway",
      port: "502"
    },
    capabilities: [
      "device.connect",
      "device.monitor",
      "device.alarm",
      "device.diagnostics"
    ]
  },
  navigation: [
    {
      key: "overview",
      title: { zh: "总览", en: "Overview" },
      description: { zh: "簇级状态和保护摘要。", en: "Cluster state and protection summary." },
      platforms: ["desktop", "web"]
    },
    {
      key: "alarms",
      title: { zh: "告警", en: "Alarms" },
      description: { zh: "事件、故障和保护记录。", en: "Events, faults and protection records." },
      platforms: ["desktop", "web"]
    }
  ],
  pages: bmsPages,
  permissions: [...bmsPermissions],
  supportedPlatforms: ["desktop", "web", "server", "agent"],
  sharedCapabilities: [
    "@shared/device-core",
    "@shared/config-core",
    "@shared/protocol-core"
  ],
  desktop: {
    enabled: true,
    entryKey: "bms",
    connectionModes: ["manual", "discover", "recent"],
    workspace: {
      defaultTab: "overview",
      supportsDetachedWindow: true
    }
  },
  web: {
    enabled: true,
    portalKey: "bms",
    siteEntryPath: "/sites/:siteId/bms",
    projectEntryPath: "/projects/:projectId/bms"
  },
  server: {
    enabled: true,
    basePath: "/api/modules/bms",
    routes: [
      {
        key: "overview",
        method: "GET",
        path: "/overview",
        description: { zh: "BMS 总览数据。", en: "BMS overview data." },
        permission: "bms.read"
      }
    ]
  },
  agent: {
    enabled: true,
    driverKey: "bms-tcp-driver",
    protocols: ["tcp"],
    collectors: ["clusters", "alarms", "protections"]
  }
};
