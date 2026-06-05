import type { DeviceModuleServiceDefinition } from "@shared/device-core";

export const pcsServiceDefinitions: DeviceModuleServiceDefinition[] = [
  {
    key: "overview-query",
    description: {
      zh: "读取 PCS 功率态势和模式摘要。",
      en: "Load PCS power posture and mode summary."
    },
    sharedCapabilities: ["sdk.platform", "device.session"]
  },
  {
    key: "control-command",
    description: {
      zh: "下发功率控制和模式切换命令。",
      en: "Send power control and mode switching commands."
    },
    sharedCapabilities: ["sdk.platform", "device.control"]
  }
];
