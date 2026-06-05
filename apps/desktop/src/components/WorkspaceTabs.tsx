import { ExportOutlined, ThunderboltOutlined } from "@ant-design/icons";
import { Tag } from "antd";
import { useEffect, useMemo, useRef, useState } from "react";
import type { WorkspaceSession } from "@shared/contracts";
import type { UiLocale } from "../model";
import { getDesktopText, getSessionStatusLabel, getStatusColor } from "../model";

interface TabMenuState {
  session: WorkspaceSession;
  x: number;
  y: number;
}

export function WorkspaceTabs({
  sessions,
  locale,
  activeSessionId,
  standaloneSessionId,
  fallbackSession,
  onChange,
  onOpenWindow
}: {
  sessions: WorkspaceSession[];
  locale: UiLocale;
  activeSessionId: string;
  standaloneSessionId?: string;
  fallbackSession?: WorkspaceSession | null;
  onChange: (sessionId: string) => void;
  onOpenWindow: (session: WorkspaceSession, position: { x: number; y: number }) => Promise<void>;
}) {
  const text = getDesktopText(locale);
  const [menuState, setMenuState] = useState<TabMenuState | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const visibleSessions = useMemo(() => {
    if (!standaloneSessionId) {
      return sessions;
    }
    const matched = sessions.filter((item) => item.sessionId === standaloneSessionId);
    if (matched.length > 0) {
      return matched;
    }
    return fallbackSession ? [fallbackSession] : [];
  }, [fallbackSession, sessions, standaloneSessionId]);

  const activeSession =
    visibleSessions.find((item) => item.sessionId === activeSessionId) ?? visibleSessions[0];

  useEffect(() => {
    if (!menuState) return;

    const close = (event: MouseEvent) => {
      const target = event.target;
      if (menuRef.current && target instanceof Node && menuRef.current.contains(target)) {
        return;
      }
      setMenuState(null);
    };

    window.addEventListener("mousedown", close);
    return () => window.removeEventListener("mousedown", close);
  }, [menuState]);

  if (visibleSessions.length === 0) {
    return (
      <div className="placeholder-panel workspace-empty">
        <ThunderboltOutlined className="placeholder-icon" />
        <h3>{text.workspaceEmptyTitle}</h3>
        <p>{text.workspaceEmptyHint}</p>
      </div>
    );
  }

  return (
    <div className="workspace-tabs-shell">
      <div className="workspace-tabbar">
        {visibleSessions.map((session) => (
          <div
            key={session.sessionId}
            className={`workspace-tab-item ${session.sessionId === activeSession?.sessionId ? "active" : ""}`}
            onContextMenu={(event) => {
              event.preventDefault();
              setMenuState({
                session,
                x: event.clientX,
                y: event.clientY
              });
            }}
          >
            <button
              type="button"
              className={`workspace-tab-button ${
                session.sessionId === activeSession?.sessionId ? "active" : ""
              }`}
              onClick={() => onChange(session.sessionId)}
            >
              <span>{session.title}</span>
              <Tag color={getStatusColor(session.status)}>{session.targetName}</Tag>
            </button>

            <button
              type="button"
              className="workspace-tab-action"
              title={text.openInWindow}
              onMouseDown={(event) => {
                event.preventDefault();
                event.stopPropagation();
                void onOpenWindow(session, { x: 0, y: 0 });
              }}
            >
              <ExportOutlined />
            </button>
          </div>
        ))}
      </div>

      {activeSession ? (
        <div className="workspace-session-panel">
          <div className="workspace-session-head">
            <div>
              <h3>
                {activeSession.title} / {activeSession.targetName}
              </h3>
              <p>
                {activeSession.site} / {activeSession.ip}:{activeSession.port} / {activeSession.protocol}
              </p>
            </div>
            <div className="workspace-status-cluster">
              <Tag color={getStatusColor(activeSession.status)}>
                {activeSession.status === "connected" ? text.running : getSessionStatusLabel(activeSession.status, locale)}
              </Tag>
              <Tag color={activeSession.detached ? "processing" : "default"}>
                {activeSession.detached ? text.detachedWindow : text.mainWindow}
              </Tag>
            </div>
          </div>

          <div className="workspace-session-body">
            <div className="workspace-metric-card">
              <span>{text.connectionState}</span>
              <strong>
                {activeSession.status === "connected" ? text.running : getSessionStatusLabel(activeSession.status, locale)}
              </strong>
              <p>
                {locale === "zh"
                  ? "连接由桌面主进程统一维护，主窗口与独立窗口共享同一设备会话。"
                  : "The desktop host maintains one device session that is shared by the main and detached windows."}
              </p>
            </div>
            <div className="workspace-metric-card">
              <span>{text.windowMode}</span>
              <strong>{activeSession.detached ? text.detachedWindow : text.mainWindow}</strong>
              <p>
                {locale === "zh"
                  ? "支持从标签页拆分独立窗口，避免重复登录和重复连接设备。"
                  : "Detach any tab into a standalone window without reconnecting or signing in again."}
              </p>
            </div>
            <div className="workspace-metric-card">
              <span>{text.sessionTime}</span>
              <strong>{activeSession.updatedAt}</strong>
              <p>
                {locale === "zh"
                  ? "这里承载当前上位机业务区，后续可继续挂接 LocalEMS、BMS、PCS 等模块页面。"
                  : "This area hosts the active workstation and can be extended with LocalEMS, BMS, PCS, and more."}
              </p>
            </div>
          </div>
        </div>
      ) : null}

      {menuState ? (
        <div
          ref={menuRef}
          className="workspace-tab-menu"
          style={{ left: menuState.x, top: menuState.y }}
          onMouseDown={(event) => event.stopPropagation()}
          onClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            className="workspace-menu-button"
            onMouseDown={(event) => {
              event.preventDefault();
              event.stopPropagation();
              void onOpenWindow(menuState.session, {
                x: menuState.x,
                y: menuState.y
              });
              setMenuState(null);
            }}
          >
            {text.openInWindow}
          </button>
        </div>
      ) : null}
    </div>
  );
}
