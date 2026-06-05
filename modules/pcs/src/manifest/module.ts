import type { DeviceModuleManifest } from "@shared/device-core";
import { pcsPages } from "../pages/index.js";
import { pcsPermissions } from "./permissions.js";

export const pcsManifest: DeviceModuleManifest = {
  meta: {
    id: "pcs",
    title: "PCS",
    accent: "gold",
    status: "planned",
    transport: "modbus-tcp",
    subtitle: {
      zh: "变流器系统",
      en: "Power conversion system"
    },
    description: {
      zh: "功率控制、运行模式、并网协同和控制流程模块。",
      en: "Business module for power control, operating modes and grid coordination."
    },
    tags: {
      zh: ["功率", "模式", "联动"],
      en: ["Power", "Mode", "Coordination"]
    },
    defaultConnection: {
      protocol: "Modbus TCP",
      port: "502"
    },
    capabilities: [
      "device.connect",
      "device.monitor",
      "device.control",
      "device.parameters"
    ]
  },
  navigation: [
    {
      key: "overview",
      title: { zh: "总览", en: "Overview" },
      description: { zh: "功率态势和运行模式。", en: "Power posture and operating mode." },
      platforms: ["desktop", "web"]
    },
    {
      key: "control",
      title: { zh: "控制", en: "Control" },
      description: { zh: "功率控制和模式切换。", en: "Power control and mode switching." },
      platforms: ["desktop", "web"]
    }
  ],
  pages: pcsPages,
  permissions: [...pcsPermissions],
  supportedPlatforms: ["desktop", "web", "server", "agent"],
  sharedCapabilities: [
    "@shared/device-core",
    "@shared/config-core",
    "@shared/protocol-core"
  ],
  desktop: {
    enabled: true,
    entryKey: "pcs",
    connectionModes: ["manual", "discover", "recent"],
    workspace: {
      defaultTab: "overview",
      supportsDetachedWindow: true
    }
  },
  web: {
    enabled: true,
    portalKey: "pcs",
    siteEntryPath: "/sites/:siteId/pcs",
    projectEntryPath: "/projects/:projectId/pcs"
  },
  server: {
    enabled: true,
    basePath: "/api/modules/pcs",
    routes: [
      {
        key: "overview",
        method: "GET",
        path: "/overview",
        description: { zh: "PCS 总览数据。", en: "PCS overview data." },
        permission: "pcs.read"
      },
      {
        key: "control",
        method: "POST",
        path: "/control-mode",
        description: { zh: "PCS 控制模式切换。", en: "PCS control mode switch." },
        permission: "pcs.control"
      }
    ]
  },
  agent: {
    enabled: true,
    driverKey: "pcs-modbus-driver",
    protocols: ["modbus-tcp"],
    collectors: ["power", "mode", "registers"]
  }
};
