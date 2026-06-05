export type AppEntry =
  | "portal"
  | "site-hub"
  | "localems"
  | "pcs"
  | "bms"
  | "cloud-console";

export type DeviceTypeId = "localems" | "bms" | "pcs";
export type DiscoveryState = "online" | "warning" | "offline";
export type DeviceConnectionState = "connected" | "disconnected";
export type TransportType = "https" | "modbus-tcp" | "tcp";

export interface DeviceModuleCard {
  id: DeviceTypeId;
  title: string;
  subtitle: string;
  description: string;
  accent: "blue" | "green" | "gold";
  tags: string[];
  connectionState: DeviceConnectionState;
  targetName?: string;
}

export interface DeviceEndpoint {
  id: string;
  type: DeviceTypeId;
  name: string;
  ip: string;
  port: number;
  protocol: string;
  state: DiscoveryState;
  site: string;
  note: string;
  lastCheckedAt?: string;
}

export interface RecentConnectionRecord {
  id: string;
  type: DeviceTypeId;
  name: string;
  ip: string;
  port: number;
  protocol: string;
  lastUsed: string;
}

export interface DeviceDiscoveryRequest {
  type: DeviceTypeId;
  range?: string;
  port?: number;
  timeoutMs?: number;
}

export interface ManualConnectPayload {
  type: DeviceTypeId;
  ip: string;
  port: string;
  protocol: string;
  username: string;
  password: string;
}

export interface DeviceConnectResult {
  ok: boolean;
  module: DeviceTypeId;
  targetName: string;
  sessionId: string;
  error?: string;
}

export interface DeviceDisconnectResult {
  ok: boolean;
  sessionId: string;
  error?: string;
}

export interface WorkspaceSession {
  sessionId: string;
  module: DeviceTypeId;
  title: string;
  targetName: string;
  ip: string;
  port: number;
  transport: TransportType;
  protocol: string;
  site: string;
  status: "connecting" | "connected" | "warning" | "offline" | "error" | "disconnected";
  detached: boolean;
  updatedAt: string;
  lastError?: string;
}

export interface PlatformSummary {
  desktop: string;
  server: string;
  contracts: string;
  agent: string;
}

export interface EntryRecord {
  key: AppEntry;
  label: string;
  description: string;
  status: "planned" | "ready";
  target: string;
}
