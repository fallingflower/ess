import type { ProtocolBinding } from "@shared/protocol-core";

export const localemsAgentDriver: ProtocolBinding = {
  key: "localems-https-driver",
  transport: "https",
  defaultPort: 443,
  description: "LocalEMS HTTPS driver",
  capabilities: ["telemetry", "alarms", "parameters"]
};
