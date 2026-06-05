import type { DeviceModuleManifest } from "@shared/device-core";
import { localemsPages } from "../pages/index.js";
import { localemsPermissions } from "./permissions.js";

export const localemsManifest: DeviceModuleManifest = {
  meta: {
    id: "localems",
    title: "LocalEMS",
    accent: "blue",
    status: "ready",
    transport: "https",
    subtitle: {
      zh: "本地能源管理系统",
      en: "Local energy management system"
    },
    description: {
      zh: "站级监控、参数配置、调试运维和设备接入的统一业务模块。",
      en: "Unified business module for monitoring, parameters, maintenance and device access."
    },
    tags: {
      zh: ["监控", "配置", "调试"],
      en: ["Monitoring", "Config", "Debug"]
    },
    defaultConnection: {
      protocol: "HTTPS",
      port: "443"
    },
    capabilities: [
      "device.connect",
      "device.monitor",
      "device.config",
      "device.debug"
    ]
  },
  navigation: [
    {
      key: "overview",
      title: { zh: "总览", en: "Overview" },
      description: { zh: "站级态势、核心指标和告警摘要。", en: "Site posture, key metrics and alarm summary." },
      platforms: ["desktop", "web"]
    },
    {
      key: "maintenance",
      title: { zh: "运维", en: "Maintenance" },
      description: { zh: "调试、诊断与自动化测试。", en: "Debugging, diagnostics and automated tests." },
      platforms: ["desktop", "web"]
    }
  ],
  pages: localemsPages,
  permissions: [...localemsPermissions],
  supportedPlatforms: ["desktop", "web", "server", "agent"],
  sharedCapabilities: [
    "@shared/device-core",
    "@shared/config-core",
    "@shared/protocol-core",
    "@shared/workspace-core"
  ],
  desktop: {
    enabled: true,
    entryKey: "localems",
    connectionModes: ["manual", "discover", "recent"],
    workspace: {
      defaultTab: "overview",
      supportsDetachedWindow: true
    }
  },
  web: {
    enabled: true,
    portalKey: "localems",
    siteEntryPath: "/sites/:siteId/localems",
    projectEntryPath: "/projects/:projectId/localems"
  },
  server: {
    enabled: true,
    basePath: "/api/modules/localems",
    routes: [
      {
        key: "overview",
        method: "GET",
        path: "/overview",
        description: { zh: "LocalEMS 站级总览数据。", en: "LocalEMS site overview data." },
        permission: "localems.read"
      },
      {
        key: "config",
        method: "GET",
        path: "/config-profile",
        description: { zh: "LocalEMS 配置模板。", en: "LocalEMS configuration profile." },
        permission: "localems.read"
      }
    ]
  },
  agent: {
    enabled: true,
    driverKey: "localems-https-driver",
    protocols: ["https"],
    collectors: ["telemetry", "alarms", "parameters"]
  }
};
