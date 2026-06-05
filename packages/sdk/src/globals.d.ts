import type {
  DeviceConnectResult,
  DeviceDisconnectResult,
  DeviceDiscoveryRequest,
  DeviceEndpoint,
  DeviceModuleCard,
  ManualConnectPayload,
  PlatformSummary,
  RecentConnectionRecord,
  WorkspaceSession
} from "@shared/contracts";

declare global {
  interface Window {
    bridge?: {
      getPlatformSummary: () => Promise<PlatformSummary>;
      getDeviceModules: () => Promise<DeviceModuleCard[]>;
      getDefaultDiscoveryRange: () => Promise<string>;
      discoverDevices: (request: DeviceDiscoveryRequest) => Promise<DeviceEndpoint[]>;
      getRecentConnections: (type: string) => Promise<RecentConnectionRecord[]>;
      connectDevice: (endpointId: string) => Promise<DeviceConnectResult>;
      connectDeviceManual: (payload: ManualConnectPayload) => Promise<DeviceConnectResult>;
      disconnectWorkspaceSession: (sessionId: string) => Promise<DeviceDisconnectResult>;
      ensureWorkspaceSession: (payload: {
        module: string;
        targetName: string;
        ip: string;
        port: number;
        transport: string;
        protocol: string;
        site: string;
        status: "connecting" | "connected" | "warning" | "offline" | "error" | "disconnected";
      }) => Promise<DeviceConnectResult>;
      getWorkspaceSessions: () => Promise<WorkspaceSession[]>;
      getWorkspaceSession: (sessionId: string) => Promise<WorkspaceSession | null>;
      openWorkspaceWindow: (sessionId: string) => Promise<{ ok: boolean; sessionId: string }>;
      openWorkspaceWindowBySession: (session: WorkspaceSession) => Promise<{ ok: boolean; sessionId: string }>;
      showWorkspaceContextMenu: (payload: {
        session: WorkspaceSession;
        x: number;
        y: number;
      }) => Promise<{ ok: boolean; sessionId: string }>;
      getWindowContext: () => Promise<{ mode: "main" } | { mode: "standalone"; sessionId: string }>;
      openModule: (moduleKey: string) => Promise<{ ok: boolean; moduleKey: string }>;
    };
  }
}

export {};
