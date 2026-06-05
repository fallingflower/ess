import type { DeviceModuleStoreDefinition } from "@shared/device-core";

export const bmsStoreDefinitions: DeviceModuleStoreDefinition[] = [
  {
    key: "cluster-state-store",
    description: {
      zh: "簇状态和保护摘要缓存。",
      en: "Cluster status and protection summary cache."
    }
  }
];
