import { useEffect, useMemo, useState } from "react";
import type {
  DeviceEndpoint,
  DeviceModuleCard,
  DeviceTypeId,
  ManualConnectPayload,
  RecentConnectionRecord,
  WorkspaceSession
} from "@shared/contracts";
import { createDesktopGateway } from "@shared/sdk";
import type { UiLocale } from "../model";

interface UseConnectionCenterOptions {
  gateway: ReturnType<typeof createDesktopGateway>;
  locale: UiLocale;
  cards: DeviceModuleCard[];
  workspaceSessions: WorkspaceSession[];
  discoveryRange: string;
  refreshCards: () => Promise<void>;
  refreshWorkspaceSessions: () => Promise<void>;
  onEnterWorkspace: (sessionId: string) => void;
}

export function useConnectionCenter({
  gateway,
  locale,
  cards,
  workspaceSessions,
  discoveryRange,
  refreshCards,
  refreshWorkspaceSessions,
  onEnterWorkspace
}: UseConnectionCenterOptions) {
  const [activeConnectModuleId, setActiveConnectModuleId] = useState<DeviceTypeId | null>(null);
  const [endpoints, setEndpoints] = useState<DeviceEndpoint[]>([]);
  const [recentConnections, setRecentConnections] = useState<RecentConnectionRecord[]>([]);
  const [selectedEndpointId, setSelectedEndpointId] = useState("");
  const [loadingDiscover, setLoadingDiscover] = useState(false);
  const [loadingManual, setLoadingManual] = useState(false);
  const [connectionError, setConnectionError] = useState<string | null>(null);

  const activeCard = useMemo(
    () => cards.find((item) => item.id === activeConnectModuleId) ?? null,
    [activeConnectModuleId, cards]
  );
  const activeModuleSessions = useMemo(
    () => workspaceSessions.filter((session) => session.module === activeConnectModuleId),
    [activeConnectModuleId, workspaceSessions]
  );

  async function loadRecentConnections(type: DeviceTypeId) {
    try {
      setRecentConnections(await gateway.getRecentConnections(type));
    } catch {
      setRecentConnections([]);
    }
  }

  useEffect(() => {
    if (!activeConnectModuleId) return;

    setConnectionError(null);
    setEndpoints([]);
    setSelectedEndpointId("");
    void loadRecentConnections(activeConnectModuleId);
  }, [activeConnectModuleId]);

  async function openWorkspaceForCard(card: DeviceModuleCard) {
    const matched = workspaceSessions.find(
      (item) =>
        item.module === card.id &&
        (item.status === "connected" || item.status === "warning" || item.status === "connecting")
    );

    if (matched) {
      onEnterWorkspace(matched.sessionId);
      return;
    }

    setActiveConnectModuleId(card.id);
  }

  async function handleCardClick(card: DeviceModuleCard) {
    if (card.connectionState === "connected") {
      await openWorkspaceForCard(card);
      return;
    }

    setActiveConnectModuleId(card.id);
  }

  async function handleScan() {
    if (!activeConnectModuleId) return;

    setLoadingDiscover(true);
    setConnectionError(null);
    try {
      const nextEndpoints = await gateway.discoverDevices({
        type: activeConnectModuleId,
        range: discoveryRange
      });
      setEndpoints(nextEndpoints);
      setSelectedEndpointId(nextEndpoints[0]?.id ?? "");
      if (nextEndpoints.length === 0) {
        setConnectionError(
          locale === "zh" ? "当前网段未发现可连接设备" : "No reachable devices found in the range"
        );
      }
    } catch (error) {
      setEndpoints([]);
      setSelectedEndpointId("");
      setConnectionError(error instanceof Error ? error.message : "Discovery failed");
    } finally {
      setLoadingDiscover(false);
    }
  }

  async function handleConnectEndpoint(endpointId: string) {
    setConnectionError(null);

    try {
      const result = await gateway.connectDevice(endpointId);
      if (!result.ok) {
        setConnectionError(result.error ?? (locale === "zh" ? "连接失败" : "Connection failed"));
        return;
      }

      await refreshCards();
      await refreshWorkspaceSessions();
      if (activeConnectModuleId) {
        await loadRecentConnections(activeConnectModuleId);
      }
      setActiveConnectModuleId(null);
      onEnterWorkspace(result.sessionId);
    } catch (error) {
      setConnectionError(error instanceof Error ? error.message : "Connection failed");
    }
  }

  async function handleManualConnect(payload: ManualConnectPayload) {
    setLoadingManual(true);
    setConnectionError(null);
    try {
      const result = await gateway.connectDeviceManual(payload);
      if (!result.ok) {
        setConnectionError(result.error ?? (locale === "zh" ? "连接失败" : "Connection failed"));
        return false;
      }

      await refreshCards();
      await refreshWorkspaceSessions();
      await loadRecentConnections(payload.type);
      setActiveConnectModuleId(null);
      onEnterWorkspace(result.sessionId);
      return true;
    } catch (error) {
      setConnectionError(error instanceof Error ? error.message : "Connection failed");
      return false;
    } finally {
      setLoadingManual(false);
    }
  }

  function closeConnectionCenter() {
    setActiveConnectModuleId(null);
    setConnectionError(null);
  }

  return {
    activeCard,
    activeModuleSessions,
    endpoints,
    recentConnections,
    selectedEndpointId,
    loadingDiscover,
    loadingManual,
    connectionError,
    setSelectedEndpointId,
    handleCardClick,
    handleScan,
    handleConnectEndpoint,
    handleManualConnect,
    closeConnectionCenter
  };
}
