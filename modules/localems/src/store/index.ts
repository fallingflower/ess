import type { DeviceModuleStoreDefinition } from "@shared/device-core";

export const localemsStoreDefinitions: DeviceModuleStoreDefinition[] = [
  {
    key: "workspace-session-store",
    description: {
      zh: "当前连接会话、活动页签和实时状态。",
      en: "Current session, active tab and live status."
    }
  },
  {
    key: "point-cache-store",
    description: {
      zh: "点表缓存和参数写入草稿。",
      en: "Point cache and parameter editing drafts."
    }
  }
];
