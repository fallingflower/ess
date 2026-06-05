import type { ProtocolBinding } from "@shared/protocol-core";

export const bmsAgentDriver: ProtocolBinding = {
  key: "bms-tcp-driver",
  transport: "tcp",
  defaultPort: 502,
  description: "BMS TCP driver",
  capabilities: ["clusters", "alarms", "protections"]
};
