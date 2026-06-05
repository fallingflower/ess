import type { DeviceEndpoint, DeviceModuleCard, WorkspaceSession } from "@shared/contracts";
import { getDefaultPort, getDefaultProtocol } from "../../model";

export function buildRecentSessionMap(sessions: WorkspaceSession[]) {
  return new Map(
    sessions.map((session) => [`${session.module}:${session.ip}:${session.port}`, session] as const)
  );
}

export function buildManualDefaults(card: DeviceModuleCard, selectedEndpoint?: DeviceEndpoint) {
  return {
    type: card.id,
    alias: `${card.title}-01`,
    ip: selectedEndpoint?.ip ?? "",
    port: selectedEndpoint ? `${selectedEndpoint.port}` : getDefaultPort(card.id),
    protocol: selectedEndpoint?.protocol ?? getDefaultProtocol(card.id),
    username: "admin",
    password: ""
  };
}
