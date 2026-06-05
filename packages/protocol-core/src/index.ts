import type { TransportType } from "@shared/contracts";

export interface ProtocolBinding {
  key: string;
  transport: TransportType;
  defaultPort: number;
  description: string;
  capabilities: string[];
}

export class ProtocolRegistry {
  private readonly bindings = new Map<string, ProtocolBinding>();

  register(binding: ProtocolBinding) {
    this.bindings.set(binding.key, binding);
  }

  get(key: string) {
    return this.bindings.get(key);
  }

  list() {
    return Array.from(this.bindings.values());
  }
}

export const defaultProtocolBindings: ProtocolBinding[] = [
  {
    key: "https",
    transport: "https",
    defaultPort: 443,
    description: "HTTPS device gateway",
    capabilities: ["login", "read", "write", "diagnostics"]
  },
  {
    key: "modbus-tcp",
    transport: "modbus-tcp",
    defaultPort: 502,
    description: "Modbus TCP field protocol",
    capabilities: ["read", "write", "polling"]
  },
  {
    key: "tcp",
    transport: "tcp",
    defaultPort: 502,
    description: "Vendor TCP gateway",
    capabilities: ["read", "diagnostics"]
  }
];

export function createDefaultProtocolRegistry() {
  const registry = new ProtocolRegistry();

  for (const binding of defaultProtocolBindings) {
    registry.register(binding);
  }

  return registry;
}
