import type { ModuleConfigProfile } from "@shared/config-core";

export const bmsConfigProfile: ModuleConfigProfile = {
  module: "bms",
  version: "1.0.0",
  sections: [
    {
      key: "protection",
      title: "Protection",
      description: "Protection thresholds and response settings.",
      fields: [
        { key: "tempHigh", label: "Temp High", type: "number", required: true },
        { key: "voltageHigh", label: "Voltage High", type: "number", required: true }
      ]
    }
  ]
};
