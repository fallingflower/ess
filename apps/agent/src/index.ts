import { deviceModuleCatalog } from "@shared/module-catalog";
import { createDefaultProtocolRegistry } from "@shared/protocol-core";

const protocolRegistry = createDefaultProtocolRegistry();
const agentModules = deviceModuleCatalog.listByPlatform("agent");

const bootSummary = agentModules.map((module) => ({
  module: module.manifest.meta.id,
  driver: module.runtime?.agentSummary?.driverKey ?? module.manifest.agent?.driverKey ?? "unknown",
  protocols: module.manifest.agent?.protocols ?? [],
  capabilities: module.runtime?.agentSummary?.capabilities ?? []
}));

console.info("[agent] protocol bindings", protocolRegistry.list().length);
console.info("[agent] loaded modules", bootSummary);
