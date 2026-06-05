import type { DeviceModuleWorkflowDefinition } from "@shared/device-core";

export const pcsWorkflowDefinitions: DeviceModuleWorkflowDefinition[] = [
  {
    key: "control-mode-switch",
    description: {
      zh: "进入工作台后执行功率控制与模式切换流程。",
      en: "Run power control and mode switching workflow after workspace entry."
    },
    triggers: ["workspace-enter", "control-submit"]
  }
];
