import { Alert, Button, List, Space, Tag } from "antd";
import type { RecentConnectionRecord, WorkspaceSession } from "@shared/contracts";
import { getDesktopText, getDiscoveryLabel, getSessionStatusLabel, getStatusColor, type UiLocale } from "../../model";
import { buildRecentSessionMap } from "./utils";

export function RecentConnectionsBoard({
  locale,
  recentConnections,
  sessions,
  connectionError,
  onQuickOpen,
  onCreateConnection
}: {
  locale: UiLocale;
  recentConnections: RecentConnectionRecord[];
  sessions: WorkspaceSession[];
  connectionError?: string | null;
  onQuickOpen: (record: RecentConnectionRecord) => Promise<void>;
  onCreateConnection: () => void;
}) {
  const text = getDesktopText(locale);
  const sessionByRecentKey = buildRecentSessionMap(sessions);

  return (
    <section className="connect-recent-board">
      <div className="connect-recent-head">
        <div>
          <h3>{text.recentConnectionsTitle}</h3>
          <p>{text.recentConnectionsHint}</p>
        </div>
      </div>

      {connectionError ? (
        <Alert
          className="connect-error-banner"
          type="error"
          message={`${text.connectFailed}: ${connectionError}`}
          showIcon
        />
      ) : null}

      {recentConnections.length > 0 ? (
        <List
          className="connect-recent-list"
          dataSource={recentConnections}
          renderItem={(item) => {
            const activeSession = sessionByRecentKey.get(`${item.type}:${item.ip}:${item.port}`);

            return (
              <List.Item className="connect-recent-item">
                <div className="connect-recent-main">
                  <div className="connect-recent-title-row">
                    <Space size={8}>
                      <Tag bordered={false} className="connect-type-tag">
                        {item.type.toUpperCase()}
                      </Tag>
                      <strong>{item.name}</strong>
                    </Space>
                    <Tag color={getStatusColor(activeSession?.status ?? "offline")}>
                      {activeSession
                        ? getSessionStatusLabel(activeSession.status, locale)
                        : getDiscoveryLabel("offline", locale)}
                    </Tag>
                  </div>
                  <div className="connect-recent-meta">
                    <span>
                      IP {item.ip}:{item.port}
                    </span>
                    <span>{item.protocol}</span>
                    <span>{item.lastUsed}</span>
                  </div>
                </div>

                <Button
                  type="primary"
                  className="connect-recent-action"
                  onClick={() => void onQuickOpen(item)}
                >
                  {activeSession ? text.openWorkspace : text.connectNow}
                </Button>
              </List.Item>
            );
          }}
        />
      ) : (
        <div className="connect-recent-empty">
          <strong>{text.emptyRecentTitle}</strong>
          <p>{text.emptyRecentHint}</p>
        </div>
      )}

      <div className="connect-recent-footer">
        <Button type="primary" ghost className="connect-create-button" onClick={onCreateConnection}>
          {text.newConnection}
        </Button>
      </div>
    </section>
  );
}
