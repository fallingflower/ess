import type { DeviceModuleWorkflowDefinition } from "@shared/device-core";

export const bmsWorkflowDefinitions: DeviceModuleWorkflowDefinition[] = [
  {
    key: "cluster-diagnostics",
    description: {
      zh: "连接后进入诊断和保护分析流程。",
      en: "Open diagnostics and protection analysis after connection."
    },
    triggers: ["workspace-enter", "diagnostics-refresh"]
  }
];
