import type { ModuleConfigProfile } from "@shared/config-core";

export const pcsConfigProfile: ModuleConfigProfile = {
  module: "pcs",
  version: "1.0.0",
  sections: [
    {
      key: "power-control",
      title: "Power Control",
      description: "Power limit and mode settings.",
      fields: [
        { key: "activeLimit", label: "Active Limit", type: "number", required: true },
        { key: "mode", label: "Mode", type: "enum", required: true }
      ]
    }
  ]
};
