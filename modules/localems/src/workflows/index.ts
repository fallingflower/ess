import type { DeviceModuleWorkflowDefinition } from "@shared/device-core";

export const localemsWorkflowDefinitions: DeviceModuleWorkflowDefinition[] = [
  {
    key: "connect-and-open-workspace",
    description: {
      zh: "连接设备后进入工作台并恢复最近会话。",
      en: "Open the workspace after connection and restore recent sessions."
    },
    triggers: ["manual-connect", "discovery-connect", "recent-connect"]
  },
  {
    key: "sync-config-profile",
    description: {
      zh: "加载配置模板并映射设备参数。",
      en: "Load the configuration profile and map device parameters."
    },
    triggers: ["workspace-enter", "config-refresh"]
  }
];
