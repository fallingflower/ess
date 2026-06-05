import { Button, Form } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { useMemo, useState } from "react";
import type { RecentConnectionRecord } from "@shared/contracts";
import { getConnectionCenterTitle, type ConnectTab } from "../model";
import { ConnectionCreateModal } from "./connect-center/ConnectionCreateModal";
import { RecentConnectionsBoard } from "./connect-center/RecentConnectionsBoard";
import type { ConnectCenterPageProps, ManualConnectFormValues } from "./connect-center/types";
import { buildRecentSessionMap } from "./connect-center/utils";

export function ConnectCenterPage({
  card,
  locale,
  discoveryRange,
  endpoints,
  recentConnections,
  sessions,
  selectedEndpointId,
  loadingDiscover,
  loadingManual,
  connectionError,
  onBack,
  onRangeChange,
  onScan,
  onSelectEndpoint,
  onManualConnect,
  onConnectEndpoint,
  onOpenSession
}: ConnectCenterPageProps) {
  const [tab, setTab] = useState<ConnectTab>("discover");
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm<ManualConnectFormValues>();
  const sessionByRecentKey = useMemo(() => buildRecentSessionMap(sessions), [sessions]);

  async function handleQuickOpen(record: RecentConnectionRecord) {
    const matched = sessionByRecentKey.get(`${record.type}:${record.ip}:${record.port}`);
    if (matched) {
      onOpenSession(matched.sessionId);
      return;
    }

    await onManualConnect({
      type: record.type,
      ip: record.ip,
      port: `${record.port}`,
      protocol: record.protocol,
      username: "admin",
      password: ""
    });
  }

  return (
    <div className="connect-page-shell">
      <div className="connect-page-toolbar">
        <Button icon={<ArrowLeftOutlined />} onClick={onBack}>
          {locale === "zh" ? "返回设备入口" : "Back to device types"}
        </Button>
        <div className="connect-page-heading">
          <h2>{getConnectionCenterTitle(locale, card.title)}</h2>
        </div>
      </div>

      <RecentConnectionsBoard
        locale={locale}
        recentConnections={recentConnections}
        sessions={sessions}
        connectionError={connectionError}
        onQuickOpen={handleQuickOpen}
        onCreateConnection={() => {
          setTab("discover");
          setModalOpen(true);
        }}
      />

      <ConnectionCreateModal
        card={card}
        locale={locale}
        tab={tab}
        modalOpen={modalOpen}
        discoveryRange={discoveryRange}
        endpoints={endpoints}
        selectedEndpointId={selectedEndpointId}
        loadingDiscover={loadingDiscover}
        loadingManual={loadingManual}
        connectionError={connectionError}
        form={form}
        onTabChange={setTab}
        onClose={() => setModalOpen(false)}
        onRangeChange={onRangeChange}
        onScan={onScan}
        onSelectEndpoint={onSelectEndpoint}
        onManualConnect={onManualConnect}
        onConnectEndpoint={onConnectEndpoint}
      />
    </div>
  );
}
