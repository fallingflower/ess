import type { ProtocolBinding } from "@shared/protocol-core";

export const pcsAgentDriver: ProtocolBinding = {
  key: "pcs-modbus-driver",
  transport: "modbus-tcp",
  defaultPort: 502,
  description: "PCS Modbus TCP driver",
  capabilities: ["power", "mode", "registers"]
};
