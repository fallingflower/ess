import { CloudOutlined } from "@ant-design/icons";
import { ConfigProvider, theme } from "antd";
import { useEffect, useMemo, useState } from "react";
import type {
  DeviceEndpoint,
  DeviceModuleCard,
  DeviceTypeId,
  ManualConnectPayload,
  PlatformSummary,
  RecentConnectionRecord,
  WorkspaceSession
} from "@shared/contracts";
import { platformSummary } from "@shared/contracts";
import { createDesktopGateway } from "@shared/sdk";
import { ConnectCenterPage } from "./components/ConnectCenterPage";
import { DesktopTopBar } from "./components/DesktopTopBar";
import { DeviceOverview } from "./components/DeviceOverview";
import { SidebarNav } from "./components/SidebarNav";
import { WorkspaceTabs } from "./components/WorkspaceTabs";
import {
  getDesktopText,
  staticDeviceCards,
  type NavKey,
  type UiLocale,
  type WindowContext
} from "./model";

function buildInitialCards() {
  return staticDeviceCards.map((card) => ({
    ...card,
    connectionState: "disconnected" as const
  }));
}

export function App() {
  const gateway = useMemo(() => createDesktopGateway(), []);
  const [summary, setSummary] = useState<PlatformSummary | null>(platformSummary);
  const [cards, setCards] = useState<DeviceModuleCard[]>(buildInitialCards());
  const [workspaceSessions, setWorkspaceSessions] = useState<WorkspaceSession[]>([]);
  const [windowContext, setWindowContext] = useState<WindowContext>({ mode: "main" });
  const [nav, setNav] = useState<NavKey>("overview");
  const [locale, setLocale] = useState<UiLocale>("zh");
  const [themeMode, setThemeMode] = useState<"dark" | "light">("dark");
  const [collapsed, setCollapsed] = useState(true);
  const [activeConnectModuleId, setActiveConnectModuleId] = useState<DeviceTypeId | null>(null);
  const [activeWorkspaceSessionId, setActiveWorkspaceSessionId] = useState("");
  const [standaloneSession, setStandaloneSession] = useState<WorkspaceSession | null>(null);
  const [endpoints, setEndpoints] = useState<DeviceEndpoint[]>([]);
  const [recent, setRecent] = useState<RecentConnectionRecord[]>([]);
  const [selectedEndpointId, setSelectedEndpointId] = useState("");
  const [discoveryRange, setDiscoveryRange] = useState("192.168.1.0/24");
  const [loadingDiscover, setLoadingDiscover] = useState(false);
  const [loadingManual, setLoadingManual] = useState(false);
  const [connectionError, setConnectionError] = useState<string | null>(null);

  const text = getDesktopText(locale);
  const isDark = themeMode === "dark";
  const activeCard = cards.find((item) => item.id === activeConnectModuleId) ?? null;
  const activeModuleSessions = workspaceSessions.filter((session) => session.module === activeConnectModuleId);

  async function refreshCards() {
    try {
      const nextCards = await gateway.getDeviceModules();
      setCards(nextCards.length > 0 ? nextCards : buildInitialCards());
    } catch {
      setCards(buildInitialCards());
    }
  }

  async function refreshWorkspaceSessions() {
    try {
      const sessions = await gateway.getWorkspaceSessions();
      setWorkspaceSessions(sessions);

      if (windowContext.mode === "standalone") {
        const matched = sessions.find((item) => item.sessionId === windowContext.sessionId);
        setStandaloneSession(matched ?? null);
      }

      if (sessions.length > 0) {
        setActiveWorkspaceSessionId((current) =>
          current && sessions.some((item) => item.sessionId === current) ? current : sessions[0].sessionId
        );
      } else {
        setActiveWorkspaceSessionId("");
      }
    } catch {
      // Keep current UI if a refresh fails.
    }
  }

  async function loadRecentConnections(type: DeviceTypeId) {
    try {
      setRecent(await gateway.getRecentConnections(type));
    } catch {
      setRecent([]);
    }
  }

  useEffect(() => {
    void gateway.getPlatformSummary().then(setSummary).catch(() => setSummary(platformSummary));
    void gateway
      .getWindowContext()
      .then((context) => {
        setWindowContext(context);
        if (context.mode === "standalone") {
          setNav("workspace");
          setActiveWorkspaceSessionId(context.sessionId);
        }
      })
      .catch(() => undefined);

    void gateway
      .getDefaultDiscoveryRange()
      .then(setDiscoveryRange)
      .catch(() => setDiscoveryRange("192.168.1.0/24"));

    void refreshCards();
    void refreshWorkspaceSessions();
  }, [gateway]);

  useEffect(() => {
    if (windowContext.mode !== "main") return;

    const timer = window.setInterval(() => {
      void refreshCards();
      void refreshWorkspaceSessions();
    }, 4000);

    return () => window.clearInterval(timer);
  }, [windowContext.mode]);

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
      setActiveWorkspaceSessionId(matched.sessionId);
      setNav("workspace");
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
        setConnectionError(locale === "zh" ? "当前网段未发现可连接设备" : "No reachable devices found in the range");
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
        setConnectionError(result.error ?? text.connectFailed);
        return;
      }

      await refreshCards();
      await refreshWorkspaceSessions();
      if (activeConnectModuleId) {
        await loadRecentConnections(activeConnectModuleId);
      }
      setActiveConnectModuleId(null);
      setActiveWorkspaceSessionId(result.sessionId);
      setNav("workspace");
    } catch (error) {
      setConnectionError(error instanceof Error ? error.message : text.connectFailed);
    }
  }

  async function handleManualConnect(payload: ManualConnectPayload) {
    setLoadingManual(true);
    setConnectionError(null);
    try {
      const result = await gateway.connectDeviceManual(payload);
      if (!result.ok) {
        setConnectionError(result.error ?? text.connectFailed);
        return false;
      }

      await refreshCards();
      await refreshWorkspaceSessions();
      await loadRecentConnections(payload.type);
      setActiveConnectModuleId(null);
      setActiveWorkspaceSessionId(result.sessionId);
      setNav("workspace");
      return true;
    } catch (error) {
      setConnectionError(error instanceof Error ? error.message : text.connectFailed);
      return false;
    } finally {
      setLoadingManual(false);
    }
  }

  async function handleOpenWorkspaceWindow(session: WorkspaceSession, position: { x: number; y: number }) {
    const detachedSession = {
      ...session,
      detached: true
    };

    setWorkspaceSessions((current) =>
      current.map((item) => (item.sessionId === session.sessionId ? detachedSession : item))
    );

    console.info("[renderer:open-window] request", detachedSession.sessionId, position.x, position.y);
    const result = await gateway.openWorkspaceWindowBySession(detachedSession);
    console.info("[renderer:open-window] result", result);
    if (!result.ok) {
      return;
    }

    await refreshWorkspaceSessions();
  }

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          colorPrimary: "#5aa8ff",
          borderRadius: 14
        },
        components: {
          Menu: {
            darkItemBg: "transparent",
            darkSubMenuItemBg: "transparent",
            itemBorderRadius: 12,
            itemHeight: 44,
            collapsedIconSize: 18
          }
        }
      }}
    >
      <div
        className={`desktop-shell ${isDark ? "theme-dark" : "theme-light"} ${
          windowContext.mode === "standalone" ? "standalone-shell" : ""
        }`}
      >
        {windowContext.mode === "main" ? (
          <DesktopTopBar
            locale={locale}
            onChangeLocale={setLocale}
            isDark={isDark}
            onToggleTheme={() => setThemeMode(isDark ? "light" : "dark")}
          />
        ) : null}

        <div className="desktop-body">
          {windowContext.mode === "main" ? (
            <SidebarNav
              collapsed={collapsed}
              nav={nav}
              locale={locale}
              onToggle={() => setCollapsed((value) => !value)}
              onChange={(nextNav) => {
                setNav(nextNav);
                if (nextNav !== "overview") {
                  setActiveConnectModuleId(null);
                }
              }}
            />
          ) : null}

          <main className="desktop-main">
            <section className="main-panel">
              {nav === "overview" && windowContext.mode === "main" && !activeCard ? (
                <DeviceOverview cards={cards} locale={locale} onCardClick={handleCardClick} />
              ) : null}

              {nav === "overview" && windowContext.mode === "main" && activeCard ? (
                <ConnectCenterPage
                  card={activeCard}
                  locale={locale}
                  discoveryRange={discoveryRange}
                  endpoints={endpoints}
                  recentConnections={recent}
                  sessions={activeModuleSessions}
                  selectedEndpointId={selectedEndpointId}
                  loadingDiscover={loadingDiscover}
                  loadingManual={loadingManual}
                  connectionError={connectionError}
                  onBack={() => {
                    setActiveConnectModuleId(null);
                    setConnectionError(null);
                  }}
                  onRangeChange={setDiscoveryRange}
                  onScan={() => void handleScan()}
                  onSelectEndpoint={setSelectedEndpointId}
                  onManualConnect={handleManualConnect}
                  onConnectEndpoint={handleConnectEndpoint}
                  onOpenSession={(sessionId) => {
                    setActiveWorkspaceSessionId(sessionId);
                    setNav("workspace");
                  }}
                />
              ) : null}

              {nav === "cloud" && windowContext.mode === "main" ? (
                <div className="placeholder-panel">
                  <CloudOutlined className="placeholder-icon" />
                  <h3>{text.cloudTitle}</h3>
                  <p>{text.cloudHint}</p>
                </div>
              ) : null}

              {(nav === "workspace" || windowContext.mode === "standalone") ? (
                <WorkspaceTabs
                  sessions={workspaceSessions}
                  locale={locale}
                  activeSessionId={activeWorkspaceSessionId}
                  standaloneSessionId={windowContext.mode === "standalone" ? windowContext.sessionId : undefined}
                  fallbackSession={standaloneSession}
                  onChange={setActiveWorkspaceSessionId}
                  onOpenWindow={handleOpenWorkspaceWindow}
                />
              ) : null}

              <div className="footer-status">
                <span>
                  {text.footerAgent}: {summary?.agent ? "Ready" : "Unknown"}
                </span>
                <span>
                  {text.footerServer}: {summary?.server ? "Connected" : "Offline"}
                </span>
              </div>
            </section>
          </main>
        </div>
      </div>
    </ConfigProvider>
  );
}
