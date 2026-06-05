/// <reference path="./globals.d.ts" />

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
import { platformSummary } from "@shared/contracts";

export interface PlatformGateway {
  getPlatformSummary(): Promise<PlatformSummary>;
  getDeviceModules(): Promise<DeviceModuleCard[]>;
  getDefaultDiscoveryRange(): Promise<string>;
  discoverDevices(request: DeviceDiscoveryRequest): Promise<DeviceEndpoint[]>;
  getRecentConnections(type: string): Promise<RecentConnectionRecord[]>;
  connectDevice(endpointId: string): Promise<DeviceConnectResult>;
  connectDeviceManual(payload: ManualConnectPayload): Promise<DeviceConnectResult>;
  disconnectWorkspaceSession(sessionId: string): Promise<DeviceDisconnectResult>;
  ensureWorkspaceSession(payload: {
    module: string;
    targetName: string;
    ip: string;
    port: number;
    transport: string;
    protocol: string;
    site: string;
    status: "connecting" | "connected" | "warning" | "offline" | "error" | "disconnected";
  }): Promise<DeviceConnectResult>;
  getWorkspaceSessions(): Promise<WorkspaceSession[]>;
  getWorkspaceSession(sessionId: string): Promise<WorkspaceSession | null>;
  openWorkspaceWindow(sessionId: string): Promise<{ ok: boolean; sessionId: string }>;
  openWorkspaceWindowBySession(session: WorkspaceSession): Promise<{ ok: boolean; sessionId: string }>;
  showWorkspaceContextMenu(payload: {
    session: WorkspaceSession;
    x: number;
    y: number;
  }): Promise<{ ok: boolean; sessionId: string }>;
  getWindowContext(): Promise<{ mode: "main" } | { mode: "standalone"; sessionId: string }>;
  openModule(moduleKey: string): Promise<{ ok: boolean; moduleKey: string }>;
}

export interface PortalGateway {
  login(username: string, password: string): Promise<{ token: string; name: string }>;
  getPortalSites(): Promise<Array<{ id: string; name: string; code: string; status: string }>>;
}

const portalSites = [
  { id: "SITE-001", name: "淮远储能厂站", code: "HYCN", status: "online" },
  { id: "SITE-002", name: "临港储能站", code: "LGCN", status: "warning" },
  { id: "SITE-003", name: "海盐储能站", code: "HYCN-2", status: "offline" }
];

interface DesktopBridge {
  getPlatformSummary: () => Promise<PlatformSummary>;
  getDeviceModules?: () => Promise<DeviceModuleCard[]>;
  getDefaultDiscoveryRange?: () => Promise<string>;
  discoverDevices?: (request: DeviceDiscoveryRequest) => Promise<DeviceEndpoint[]>;
  getRecentConnections?: (type: string) => Promise<RecentConnectionRecord[]>;
  connectDevice?: (endpointId: string) => Promise<DeviceConnectResult>;
  connectDeviceManual?: (payload: ManualConnectPayload) => Promise<DeviceConnectResult>;
  disconnectWorkspaceSession?: (sessionId: string) => Promise<DeviceDisconnectResult>;
  ensureWorkspaceSession?: (payload: {
    module: string;
    targetName: string;
    ip: string;
    port: number;
    transport: string;
    protocol: string;
    site: string;
    status: "connecting" | "connected" | "warning" | "offline" | "error" | "disconnected";
  }) => Promise<DeviceConnectResult>;
  getWorkspaceSessions?: () => Promise<WorkspaceSession[]>;
  getWorkspaceSession?: (sessionId: string) => Promise<WorkspaceSession | null>;
  openWorkspaceWindow?: (sessionId: string) => Promise<{ ok: boolean; sessionId: string }>;
  openWorkspaceWindowBySession?: (session: WorkspaceSession) => Promise<{ ok: boolean; sessionId: string }>;
  showWorkspaceContextMenu?: (payload: {
    session: WorkspaceSession;
    x: number;
    y: number;
  }) => Promise<{ ok: boolean; sessionId: string }>;
  getWindowContext?: () => Promise<{ mode: "main" } | { mode: "standalone"; sessionId: string }>;
  openModule?: (moduleKey: string) => Promise<{ ok: boolean; moduleKey: string }>;
}

export function createDesktopGateway(): PlatformGateway {
  const bridge = window.bridge as DesktopBridge | undefined;

  return {
    async getPlatformSummary() {
      try {
        if (!bridge) {
          return platformSummary;
        }
        return await bridge.getPlatformSummary();
      } catch {
        return platformSummary;
      }
    },
    async getDeviceModules() {
      return (await bridge?.getDeviceModules?.()) ?? [];
    },
    async getDefaultDiscoveryRange() {
      return (await bridge?.getDefaultDiscoveryRange?.()) ?? "192.168.1.0/24";
    },
    async discoverDevices(request: DeviceDiscoveryRequest) {
      return (await bridge?.discoverDevices?.(request)) ?? [];
    },
    async getRecentConnections(type: string) {
      return (await bridge?.getRecentConnections?.(type)) ?? [];
    },
    async connectDevice(endpointId: string) {
      return (
        (await bridge?.connectDevice?.(endpointId)) ?? {
          ok: false,
          module: "localems",
          targetName: "",
          sessionId: ""
        }
      );
    },
    async connectDeviceManual(payload: ManualConnectPayload) {
      return (
        (await bridge?.connectDeviceManual?.(payload)) ?? {
          ok: false,
          module: payload.type,
          targetName: "",
          sessionId: ""
        }
      );
    },
    async disconnectWorkspaceSession(sessionId: string) {
      return (await bridge?.disconnectWorkspaceSession?.(sessionId)) ?? { ok: false, sessionId };
    },
    async ensureWorkspaceSession(payload) {
      return (
        (await bridge?.ensureWorkspaceSession?.(payload)) ?? {
          ok: false,
          module: payload.module as DeviceConnectResult["module"],
          targetName: payload.targetName,
          sessionId: `${payload.module}:${payload.ip}`
        }
      );
    },
    async getWorkspaceSessions() {
      return (await bridge?.getWorkspaceSessions?.()) ?? [];
    },
    async getWorkspaceSession(sessionId: string) {
      return (await bridge?.getWorkspaceSession?.(sessionId)) ?? null;
    },
    async openWorkspaceWindow(sessionId: string) {
      return (await bridge?.openWorkspaceWindow?.(sessionId)) ?? { ok: false, sessionId };
    },
    async openWorkspaceWindowBySession(session: WorkspaceSession) {
      return (await bridge?.openWorkspaceWindowBySession?.(session)) ?? { ok: false, sessionId: session.sessionId };
    },
    async showWorkspaceContextMenu(payload) {
      return (
        (await bridge?.showWorkspaceContextMenu?.(payload)) ?? {
          ok: false,
          sessionId: payload.session.sessionId
        }
      );
    },
    async getWindowContext() {
      return (await bridge?.getWindowContext?.()) ?? { mode: "main" };
    },
    async openModule(moduleKey: string) {
      return (await bridge?.openModule?.(moduleKey)) ?? { ok: false, moduleKey };
    }
  };
}

export function createBrowserGateway(baseUrl = "http://127.0.0.1:3000"): PlatformGateway {
  return {
    async getPlatformSummary() {
      try {
        const response = await fetch(`${baseUrl}/api/platform/summary`);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        return (await response.json()) as PlatformSummary;
      } catch {
        return platformSummary;
      }
    },
    async getDeviceModules() {
      return [];
    },
    async getDefaultDiscoveryRange() {
      return "192.168.1.0/24";
    },
    async discoverDevices(_request: DeviceDiscoveryRequest) {
      return [];
    },
    async getRecentConnections(_type: string) {
      return [];
    },
    async connectDevice(_endpointId: string) {
      return { ok: false, module: "localems", targetName: "", sessionId: "" };
    },
    async connectDeviceManual(payload: ManualConnectPayload) {
      return { ok: false, module: payload.type, targetName: "", sessionId: "" };
    },
    async disconnectWorkspaceSession(sessionId: string) {
      return { ok: false, sessionId };
    },
    async ensureWorkspaceSession(payload) {
      return {
        ok: false,
        module: payload.module as DeviceConnectResult["module"],
        targetName: payload.targetName,
        sessionId: `${payload.module}:${payload.ip}`
      };
    },
    async getWorkspaceSessions() {
      return [];
    },
    async getWorkspaceSession(_sessionId: string) {
      return null;
    },
    async openWorkspaceWindow(sessionId: string) {
      return { ok: false, sessionId };
    },
    async openWorkspaceWindowBySession(session: WorkspaceSession) {
      return { ok: false, sessionId: session.sessionId };
    },
    async showWorkspaceContextMenu(payload) {
      return { ok: false, sessionId: payload.session.sessionId };
    },
    async getWindowContext() {
      return { mode: "main" };
    },
    async openModule(moduleKey: string) {
      return { ok: false, moduleKey };
    }
  };
}

export function createPortalGateway(): PortalGateway {
  return {
    async login(username: string) {
      return {
        token: `demo-token-${username || "guest"}`,
        name: username || "游客"
      };
    },
    async getPortalSites() {
      return portalSites;
    }
  };
}
