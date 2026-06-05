import { CloudOutlined } from "@ant-design/icons";
import { ConfigProvider, theme } from "antd";
import { lazy, Suspense, useEffect, useState } from "react";
import type { WorkspaceSession } from "@shared/contracts";
import { DesktopTopBar } from "./components/DesktopTopBar";
import { SidebarNav } from "./components/SidebarNav";
import { getDesktopText, type NavKey, type ThemeMode, type UiLocale } from "./model";
import { useConnectionCenter } from "./hooks/useConnectionCenter";
import { useDesktopRuntime } from "./hooks/useDesktopRuntime";

const DeviceOverview = lazy(() =>
  import("./components/DeviceOverview").then((module) => ({ default: module.DeviceOverview }))
);
const ConnectCenterPage = lazy(() =>
  import("./components/ConnectCenterPage").then((module) => ({ default: module.ConnectCenterPage }))
);
const WorkspaceTabs = lazy(() =>
  import("./components/WorkspaceTabs").then((module) => ({ default: module.WorkspaceTabs }))
);

export function App() {
  const [nav, setNav] = useState<NavKey>("overview");
  const [locale, setLocale] = useState<UiLocale>("zh");
  const [themeMode, setThemeMode] = useState<ThemeMode>("dark");
  const [collapsed, setCollapsed] = useState(true);

  const runtime = useDesktopRuntime(locale);
  const text = getDesktopText(locale);
  const isDark = themeMode === "dark";
  const isStandalone = runtime.windowContext.mode === "standalone";

  function enterWorkspace(sessionId: string) {
    runtime.setActiveWorkspaceSessionId(sessionId);
    setNav("workspace");
  }

  const connectionCenter = useConnectionCenter({
    gateway: runtime.gateway,
    locale,
    cards: runtime.cards,
    workspaceSessions: runtime.workspaceSessions,
    discoveryRange: runtime.discoveryRange,
    refreshCards: runtime.refreshCards,
    refreshWorkspaceSessions: runtime.refreshWorkspaceSessions,
    onEnterWorkspace: enterWorkspace
  });

  useEffect(() => {
    if (isStandalone) {
      setNav("workspace");
    }
  }, [isStandalone]);

  async function handleOpenWorkspaceWindow(session: WorkspaceSession, position: { x: number; y: number }) {
    const detachedSession = {
      ...session,
      detached: true
    };

    const result = await runtime.gateway.openWorkspaceWindowBySession(detachedSession);
    if (!result.ok) {
      return;
    }

    await runtime.refreshWorkspaceSessions();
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
      <div className={`desktop-shell ${isDark ? "theme-dark" : "theme-light"} ${isStandalone ? "standalone-shell" : ""}`}>
        {!isStandalone ? (
          <DesktopTopBar
            locale={locale}
            onChangeLocale={setLocale}
            isDark={isDark}
            onToggleTheme={() => setThemeMode(isDark ? "light" : "dark")}
          />
        ) : null}

        <div className="desktop-body">
          {!isStandalone ? (
            <SidebarNav
              collapsed={collapsed}
              nav={nav}
              locale={locale}
              onToggle={() => setCollapsed((value) => !value)}
              onChange={(nextNav) => {
                setNav(nextNav);
                if (nextNav !== "overview") {
                  connectionCenter.closeConnectionCenter();
                }
              }}
            />
          ) : null}

          <main className="desktop-main">
            <section className="main-panel">
              <Suspense
                fallback={
                  <div className="placeholder-panel">
                    <CloudOutlined className="placeholder-icon" />
                    <h3>{text.loadingModules}</h3>
                    <p>{text.cloudHint}</p>
                  </div>
                }
              >
                {nav === "overview" && !isStandalone && !connectionCenter.activeCard ? (
                  <DeviceOverview cards={runtime.cards} locale={locale} onCardClick={connectionCenter.handleCardClick} />
                ) : null}

                {nav === "overview" && !isStandalone && connectionCenter.activeCard ? (
                  <ConnectCenterPage
                    card={connectionCenter.activeCard}
                    locale={locale}
                    discoveryRange={runtime.discoveryRange}
                    endpoints={connectionCenter.endpoints}
                    recentConnections={connectionCenter.recentConnections}
                    sessions={connectionCenter.activeModuleSessions}
                    selectedEndpointId={connectionCenter.selectedEndpointId}
                    loadingDiscover={connectionCenter.loadingDiscover}
                    loadingManual={connectionCenter.loadingManual}
                    connectionError={connectionCenter.connectionError}
                    onBack={connectionCenter.closeConnectionCenter}
                    onRangeChange={runtime.setDiscoveryRange}
                    onScan={() => void connectionCenter.handleScan()}
                    onSelectEndpoint={connectionCenter.setSelectedEndpointId}
                    onManualConnect={connectionCenter.handleManualConnect}
                    onConnectEndpoint={connectionCenter.handleConnectEndpoint}
                    onOpenSession={enterWorkspace}
                  />
                ) : null}

                {nav === "cloud" && !isStandalone ? (
                  <div className="placeholder-panel">
                    <CloudOutlined className="placeholder-icon" />
                    <h3>{text.cloudTitle}</h3>
                    <p>{text.cloudHint}</p>
                  </div>
                ) : null}

                {(nav === "workspace" || isStandalone) ? (
                  <WorkspaceTabs
                    sessions={runtime.workspaceSessions}
                    locale={locale}
                    activeSessionId={runtime.activeWorkspaceSessionId}
                    standaloneSessionId={
                      runtime.windowContext.mode === "standalone"
                        ? runtime.windowContext.sessionId
                        : undefined
                    }
                    fallbackSession={runtime.standaloneSession}
                    onChange={runtime.setActiveWorkspaceSessionId}
                    onOpenWindow={handleOpenWorkspaceWindow}
                  />
                ) : null}

                <div className="footer-status">
                  <span>
                    {text.footerAgent}: {runtime.summary?.agent ? "Ready" : "Unknown"}
                  </span>
                  <span>
                    {text.footerServer}: {runtime.summary?.server ? "Connected" : "Offline"}
                  </span>
                </div>
              </Suspense>
            </section>
          </main>
        </div>
      </div>
    </ConfigProvider>
  );
}
