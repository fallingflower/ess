import type {
  DeviceConnectResult,
  DeviceConnectionState,
  DeviceDisconnectResult,
  DeviceDiscoveryRequest,
  DeviceEndpoint,
  DeviceModuleCard,
  DeviceTypeId,
  ManualConnectPayload,
  RecentConnectionRecord,
  TransportType,
  WorkspaceSession
} from "../contracts.js";
import {
  expandCidr,
  getDefaultDiscoveryRange,
  getDefaultPort,
  normalizeTransport,
  openTransportSocket,
  type LiveSocket
} from "./network.js";

interface DeviceProfile {
  module: DeviceTypeId;
  targetName: string;
  ip: string;
  port: number;
  transport: TransportType;
  protocol: string;
  site: string;
}

interface LiveConnectionRecord {
  socket: LiveSocket;
  transport: TransportType;
}

const baseDeviceCards: Omit<DeviceModuleCard, "connectionState" | "targetName">[] = [
  {
    id: "localems",
    title: "LocalEMS",
    subtitle: "Local energy management",
    description: "Local monitoring, parameter access, control and commissioning entry.",
    accent: "blue",
    tags: ["Monitor", "Configure", "Debug"]
  },
  {
    id: "bms",
    title: "BMS",
    subtitle: "Battery management",
    description: "Battery status, protection strategy, diagnostics and channel access.",
    accent: "green",
    tags: ["Status", "Protection", "Diagnostics"]
  },
  {
    id: "pcs",
    title: "PCS",
    subtitle: "Power conversion",
    description: "Power control, operating modes, parallel coordination and commissioning access.",
    accent: "gold",
    tags: ["Power", "Modes", "Coordination"]
  }
];

function nowLabel() {
  const now = new Date();
  const pad = (value: number) => `${value}`.padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(
    now.getMinutes()
  )}:${pad(now.getSeconds())}`;
}

function buildSessionId(profile: DeviceProfile) {
  return `${profile.module}:${profile.transport}:${profile.ip}:${profile.port}`;
}

function sortByUpdatedAt(items: WorkspaceSession[]) {
  return [...items].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

function activeConnectionState(status: WorkspaceSession["status"]): DeviceConnectionState {
  return status === "connected" || status === "warning" ? "connected" : "disconnected";
}

export class ConnectionManager {
  private readonly workspaceSessions = new Map<string, WorkspaceSession>();
  private readonly liveConnections = new Map<string, LiveConnectionRecord>();
  private readonly discoveredEndpoints = new Map<string, DeviceEndpoint>();
  private recentConnections: RecentConnectionRecord[] = [];

  getDeviceModules() {
    return baseDeviceCards.map((card) => {
      const latest = sortByUpdatedAt(
        Array.from(this.workspaceSessions.values()).filter(
          (session) => session.module === card.id && activeConnectionState(session.status) === "connected"
        )
      )[0];

      return {
        ...card,
        connectionState: latest ? "connected" : "disconnected",
        targetName: latest?.targetName
      } satisfies DeviceModuleCard;
    });
  }

  getRecentConnections(type: DeviceTypeId) {
    return this.recentConnections.filter((item) => item.type === type);
  }

  listWorkspaceSessions() {
    return sortByUpdatedAt(Array.from(this.workspaceSessions.values()));
  }

  getWorkspaceSession(sessionId: string) {
    return this.workspaceSessions.get(sessionId) ?? null;
  }

  setSessionDetached(sessionId: string, detached: boolean) {
    const session = this.workspaceSessions.get(sessionId);
    if (!session) return;

    this.workspaceSessions.set(sessionId, {
      ...session,
      detached,
      updatedAt: nowLabel()
    });
  }

  async discoverDevices(request: DeviceDiscoveryRequest) {
    const transport = normalizeTransport(
      request.type === "localems" ? "https" : request.type === "pcs" ? "modbus tcp" : "tcp",
      request.type
    );
    const port = request.port ?? getDefaultPort(request.type, transport);
    const range = request.range?.trim() || getDefaultDiscoveryRange();
    const timeoutMs = request.timeoutMs ?? 1200;
    const hosts = expandCidr(range).slice(0, 254);
    const matches: DeviceEndpoint[] = [];
    const concurrency = 24;

    for (let index = 0; index < hosts.length; index += concurrency) {
      const batch = hosts.slice(index, index + concurrency);
      const results = await Promise.all(
        batch.map(async (host: string) => {
          try {
            const socket = await openTransportSocket({
              host,
              port,
              transport,
              timeoutMs
            });
            socket.destroy();

            const endpoint: DeviceEndpoint = {
              id: `${request.type}:${transport}:${host}:${port}`,
              type: request.type,
              name: `${request.type.toUpperCase()} ${host}`,
              ip: host,
              port,
              protocol:
                transport === "https" ? "HTTPS" : transport === "modbus-tcp" ? "Modbus TCP" : "TCP Gateway",
              state: "online",
              site: "Direct Device",
              note: `Transport probe succeeded on ${host}:${port}.`,
              lastCheckedAt: nowLabel()
            };

            this.discoveredEndpoints.set(endpoint.id, endpoint);
            return endpoint;
          } catch {
            return null;
          }
        })
      );

      matches.push(...results.filter((item: DeviceEndpoint | null): item is DeviceEndpoint => Boolean(item)));
    }

    return matches;
  }

  async connectDiscoveredEndpoint(endpointId: string) {
    const endpoint = this.discoveredEndpoints.get(endpointId);
    if (!endpoint) {
      return this.buildConnectError("localems", "Endpoint not found");
    }

    return await this.connectProfile({
      module: endpoint.type,
      targetName: endpoint.name,
      ip: endpoint.ip,
      port: endpoint.port,
      transport: normalizeTransport(endpoint.protocol, endpoint.type),
      protocol: endpoint.protocol,
      site: endpoint.site
    });
  }

  async connectManual(payload: ManualConnectPayload) {
    const port = Number(payload.port);
    if (!payload.ip || Number.isNaN(port) || port <= 0) {
      return this.buildConnectError(payload.type, "Invalid host or port");
    }

    return await this.connectProfile({
      module: payload.type,
      targetName: `${payload.type.toUpperCase()} ${payload.ip}`,
      ip: payload.ip.trim(),
      port,
      transport: normalizeTransport(payload.protocol, payload.type),
      protocol: payload.protocol,
      site: "Unassigned site"
    });
  }

  async disconnectSession(sessionId: string): Promise<DeviceDisconnectResult> {
    const existing = this.liveConnections.get(sessionId);
    if (existing) {
      existing.socket.destroy();
      this.liveConnections.delete(sessionId);
    }

    const session = this.workspaceSessions.get(sessionId);
    if (!session) {
      return { ok: false, sessionId, error: "Session not found" };
    }

    this.workspaceSessions.set(sessionId, {
      ...session,
      status: "disconnected",
      updatedAt: nowLabel(),
      lastError: undefined
    });

    return { ok: true, sessionId };
  }

  ensureSession(session: WorkspaceSession) {
    this.workspaceSessions.set(session.sessionId, session);
    return {
      ok: true,
      module: session.module,
      targetName: session.targetName,
      sessionId: session.sessionId
    } satisfies DeviceConnectResult;
  }

  openModule(moduleKey: string) {
    const existing = sortByUpdatedAt(
      Array.from(this.workspaceSessions.values()).filter(
        (session) => session.module === moduleKey && activeConnectionState(session.status) === "connected"
      )
    )[0];

    if (!existing) {
      return { ok: false, moduleKey };
    }

    return {
      ok: true,
      moduleKey,
      sessionId: existing.sessionId
    };
  }

  getDefaultDiscoveryRange() {
    return getDefaultDiscoveryRange();
  }

  private async connectProfile(profile: DeviceProfile) {
    const sessionId = buildSessionId(profile);
    const existing = this.liveConnections.get(sessionId);

    if (existing && !existing.socket.destroyed) {
      const current = this.workspaceSessions.get(sessionId);
      if (current) {
        this.workspaceSessions.set(sessionId, {
          ...current,
          updatedAt: nowLabel(),
          status: "connected",
          lastError: undefined
        });
      }

      this.rememberRecent(profile);
      return {
        ok: true,
        module: profile.module,
        targetName: profile.targetName,
        sessionId
      } satisfies DeviceConnectResult;
    }

    this.workspaceSessions.set(sessionId, {
      sessionId,
      module: profile.module,
      title: profile.module.toUpperCase(),
      targetName: profile.targetName,
      ip: profile.ip,
      port: profile.port,
      transport: profile.transport,
      protocol: profile.protocol,
      site: profile.site,
      status: "connecting",
      detached: false,
      updatedAt: nowLabel()
    });

    try {
      const socket = await openTransportSocket({
        host: profile.ip,
        port: profile.port,
        transport: profile.transport,
        timeoutMs: 3_500
      });

      this.registerLiveConnection(sessionId, socket, profile.transport);
      this.workspaceSessions.set(sessionId, {
        sessionId,
        module: profile.module,
        title: profile.module.toUpperCase(),
        targetName: profile.targetName,
        ip: profile.ip,
        port: profile.port,
        transport: profile.transport,
        protocol: profile.protocol,
        site: profile.site,
        status: "connected",
        detached: false,
        updatedAt: nowLabel()
      });
      this.rememberRecent(profile);

      return {
        ok: true,
        module: profile.module,
        targetName: profile.targetName,
        sessionId
      } satisfies DeviceConnectResult;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Connection failed";
      this.workspaceSessions.set(sessionId, {
        sessionId,
        module: profile.module,
        title: profile.module.toUpperCase(),
        targetName: profile.targetName,
        ip: profile.ip,
        port: profile.port,
        transport: profile.transport,
        protocol: profile.protocol,
        site: profile.site,
        status: "error",
        detached: false,
        updatedAt: nowLabel(),
        lastError: message
      });

      return this.buildConnectError(profile.module, message);
    }
  }

  private registerLiveConnection(sessionId: string, socket: LiveSocket, transport: TransportType) {
    const clear = (status: WorkspaceSession["status"], error?: string) => {
      this.liveConnections.delete(sessionId);
      const session = this.workspaceSessions.get(sessionId);
      if (!session) return;

      this.workspaceSessions.set(sessionId, {
        ...session,
        status,
        updatedAt: nowLabel(),
        lastError: error
      });
    };

    socket.setKeepAlive(true, 15_000);
    socket.on("close", () => clear("disconnected"));
    socket.on("error", (error: Error) => clear("error", error.message));

    this.liveConnections.set(sessionId, {
      socket,
      transport
    });
  }

  private rememberRecent(profile: DeviceProfile) {
    const record: RecentConnectionRecord = {
      id: `${profile.module}:${profile.ip}:${profile.port}`,
      type: profile.module,
      name: profile.targetName,
      ip: profile.ip,
      port: profile.port,
      protocol: profile.protocol,
      lastUsed: nowLabel()
    };

    this.recentConnections = [
      record,
      ...this.recentConnections.filter(
        (item) => !(item.type === record.type && item.ip === record.ip && item.port === record.port)
      )
    ].slice(0, 12);
  }

  private buildConnectError(module: DeviceTypeId, error: string): DeviceConnectResult {
    return {
      ok: false,
      module,
      targetName: "",
      sessionId: "",
      error
    };
  }
}
