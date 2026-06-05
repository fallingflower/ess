import type { ModuleConfigProfile } from "@shared/config-core";

export const localemsConfigProfile: ModuleConfigProfile = {
  module: "localems",
  version: "1.0.0",
  sections: [
    {
      key: "network",
      title: "Network",
      description: "Connectivity and gateway settings.",
      fields: [
        { key: "host", label: "Host", type: "string", required: true },
        { key: "port", label: "Port", type: "number", required: true }
      ]
    },
    {
      key: "sampling",
      title: "Sampling",
      description: "Telemetry sampling and upload window.",
      fields: [
        { key: "interval", label: "Interval", type: "number", required: true },
        { key: "batch", label: "Batch", type: "number", required: true }
      ]
    }
  ]
};
