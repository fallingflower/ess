import {
  Alert,
  Button,
  Form,
  Input,
  List,
  Modal,
  Segmented,
  Space,
  Tag
} from "antd";
import {
  ArrowLeftOutlined,
  PlusOutlined,
  RadarChartOutlined
} from "@ant-design/icons";
import { useEffect, useMemo, useRef, useState } from "react";
import type {
  DeviceEndpoint,
  DeviceModuleCard,
  ManualConnectPayload,
  RecentConnectionRecord,
  WorkspaceSession
} from "@shared/contracts";
import type { ConnectTab, UiLocale } from "../model";
import {
  getDefaultPort,
  getDefaultProtocol,
  getDesktopText,
  getDiscoveryLabel,
  getSessionStatusLabel,
  getStatusColor
} from "../model";

function buildRecentSessionMap(sessions: WorkspaceSession[]) {
  return new Map(
    sessions.map((session) => [`${session.module}:${session.ip}:${session.port}`, session] as const)
  );
}

function buildManualDefaults(card: DeviceModuleCard, selectedEndpoint?: DeviceEndpoint) {
  return {
    type: card.id,
    alias: `${card.title}-01`,
    ip: selectedEndpoint?.ip ?? "",
    port: selectedEndpoint ? `${selectedEndpoint.port}` : getDefaultPort(card.id),
    protocol: selectedEndpoint?.protocol ?? getDefaultProtocol(card.id),
    username: "admin",
    password: ""
  };
}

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
}: {
  card: DeviceModuleCard;
  locale: UiLocale;
  discoveryRange: string;
  endpoints: DeviceEndpoint[];
  recentConnections: RecentConnectionRecord[];
  sessions: WorkspaceSession[];
  selectedEndpointId: string;
  loadingDiscover: boolean;
  loadingManual: boolean;
  connectionError?: string | null;
  onBack: () => void;
  onRangeChange: (value: string) => void;
  onScan: () => void;
  onSelectEndpoint: (id: string) => void;
  onManualConnect: (payload: ManualConnectPayload) => Promise<boolean>;
  onConnectEndpoint: (endpointId: string) => Promise<void>;
  onOpenSession: (sessionId: string) => void;
}) {
  const text = getDesktopText(locale);
  const [tab, setTab] = useState<ConnectTab>("discover");
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm<
    ManualConnectPayload & {
      alias?: string;
    }
  >();
  const wasModalOpenRef = useRef(false);

  const selectedEndpoint = useMemo(
    () => endpoints.find((item) => item.id === selectedEndpointId),
    [endpoints, selectedEndpointId]
  );
  const sessionByRecentKey = useMemo(() => buildRecentSessionMap(sessions), [sessions]);
  const titleText =
    locale === "zh" ? `连接中心 / ${card.title}` : `${card.title} / Connection Center`;
  const recentTitle = locale === "zh" ? "最近连接" : "Recent Connections";
  const recentHint =
    locale === "zh"
      ? "查看最近使用的连接配置，快速回到对应设备工作台。"
      : "Review recent connection profiles and jump back into the workspace.";
  const newConnectionText = locale === "zh" ? "新建连接" : "New Connection";
  const openWorkspaceText = locale === "zh" ? "进入工作台" : "Open Workspace";
  const connectNowText = locale === "zh" ? "连接" : "Connect";
  const modalTitle = locale === "zh" ? `连接 ${card.title}` : `Connect ${card.title}`;
  const modalHint =
    locale === "zh"
      ? "选择连接方式立刻开始设备接入"
      : "Choose a connection method to start device access.";
  const aliasLabel = locale === "zh" ? "名称" : "Name";
  const emptyRecentTitle = locale === "zh" ? "还没有最近连接记录" : "No recent connections yet";
  const emptyRecentHint =
    locale === "zh"
      ? "点击下方的新建连接，创建第一条设备连接配置。"
      : "Create your first device connection from the action below.";

  useEffect(() => {
    if (modalOpen && !wasModalOpenRef.current) {
      form.resetFields();
      form.setFieldsValue(buildManualDefaults(card, selectedEndpoint));
    }

    wasModalOpenRef.current = modalOpen;
  }, [card, form, modalOpen, selectedEndpoint]);

  useEffect(() => {
    if (!modalOpen || tab !== "manual" || !selectedEndpoint) {
      return;
    }

    const hasUserEditedConnectionFields = form.isFieldsTouched(
      ["alias", "ip", "port", "protocol", "username", "password"],
      true
    );

    if (hasUserEditedConnectionFields) {
      return;
    }

    form.setFieldsValue(buildManualDefaults(card, selectedEndpoint));
  }, [card, form, modalOpen, selectedEndpoint, tab]);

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
          {text.backToDevices}
        </Button>
        <div className="connect-page-heading">
          <h2>{titleText}</h2>
        </div>
      </div>

      <section className="connect-recent-board">
        <div className="connect-recent-head">
          <div>
            <h3>{recentTitle}</h3>
            <p>{recentHint}</p>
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
                    onClick={() => void handleQuickOpen(item)}
                  >
                    {activeSession ? openWorkspaceText : connectNowText}
                  </Button>
                </List.Item>
              );
            }}
          />
        ) : (
          <div className="connect-recent-empty">
            <div className="connect-recent-empty-badge">{card.title}</div>
            <strong>{emptyRecentTitle}</strong>
            <p>{emptyRecentHint}</p>
          </div>
        )}

        <div className="connect-recent-footer">
          <Button
            type="primary"
            ghost
            icon={<PlusOutlined />}
            className="connect-create-button"
            onClick={() => {
              setTab("discover");
              setModalOpen(true);
            }}
          >
            {newConnectionText}
          </Button>
        </div>
      </section>

      <Modal
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        footer={null}
        width={560}
        destroyOnHidden
        forceRender
        className="connect-create-modal"
        closeIcon={<span className="connect-modal-close">×</span>}
      >
        <div className="connect-modal-shell">
          <div className="connect-modal-header">
            <div>
              <h3>{modalTitle}</h3>
              <p>{modalHint}</p>
            </div>
            <Segmented
              className="connect-mode-toggle"
              value={tab}
              onChange={(value) => setTab(value as ConnectTab)}
              options={[
                { label: text.autoConnect, value: "discover" },
                { label: text.manualConnect, value: "manual" }
              ]}
            />
          </div>

          {connectionError ? (
            <Alert
              className="connect-error-banner connect-modal-alert"
              type="error"
              message={`${text.connectFailed}: ${connectionError}`}
              showIcon
            />
          ) : null}

          {tab === "discover" ? (
            <div className="connect-modal-panel">
              <div className="connect-modal-scanbar">
                <Button
                  type="default"
                  icon={<RadarChartOutlined />}
                  className="connect-scan-button"
                  loading={loadingDiscover}
                  onClick={onScan}
                >
                  {loadingDiscover ? text.scanning : text.startScan}
                </Button>
                <div className="connect-modal-range">
                  <span>{text.scanRange}</span>
                  <Input value={discoveryRange} onChange={(event) => onRangeChange(event.target.value)} />
                </div>
              </div>

              <List
                className="connect-modal-device-list"
                locale={{ emptyText: text.endpointEmpty }}
                dataSource={endpoints}
                renderItem={(item) => (
                  <List.Item className="connect-modal-device-item">
                    <div className="connect-modal-device-main">
                      <div className="connect-modal-device-title">
                        <strong>{item.name}</strong>
                        <Tag color={getStatusColor(item.state)}>{getDiscoveryLabel(item.state, locale)}</Tag>
                      </div>
                      <div className="connect-modal-device-meta">
                        <span>{item.ip}</span>
                        <span>{item.protocol}</span>
                      </div>
                    </div>
                    <Button
                      type={selectedEndpointId === item.id ? "primary" : "default"}
                      className="connect-device-action"
                      onClick={() => {
                        onSelectEndpoint(item.id);
                        void onConnectEndpoint(item.id);
                      }}
                    >
                      {connectNowText}
                    </Button>
                  </List.Item>
                )}
              />
            </div>
          ) : null}

          {tab === "manual" ? (
            <div className="connect-modal-panel">
              <Form
                form={form}
                layout="vertical"
                className="connect-modal-form"
                onFinish={async (values) => {
                  const ok = await onManualConnect(values);
                  if (ok) {
                    setModalOpen(false);
                  }
                }}
              >
                <Form.Item name="type" hidden>
                  <Input />
                </Form.Item>
                <Form.Item name="alias" label={aliasLabel}>
                  <Input />
                </Form.Item>
                <Form.Item name="ip" label="IP" rules={[{ required: true, message: "Please input IP" }]}>
                  <Input />
                </Form.Item>
                <div className="connect-modal-form-inline">
                  <Form.Item name="port" label="Port" rules={[{ required: true, message: "Please input port" }]}>
                    <Input />
                  </Form.Item>
                  <Form.Item
                    name="protocol"
                    label="Protocol"
                    rules={[{ required: true, message: "Please input protocol" }]}
                  >
                    <Input />
                  </Form.Item>
                </div>
                <div className="connect-modal-form-inline">
                  <Form.Item name="username" label="Username">
                    <Input />
                  </Form.Item>
                  <Form.Item name="password" label="Password">
                    <Input.Password />
                  </Form.Item>
                </div>
                <Button type="primary" htmlType="submit" block size="large" loading={loadingManual}>
                  {locale === "zh" ? "立即连接" : "Connect Now"}
                </Button>
              </Form>
            </div>
          ) : null}
        </div>
      </Modal>
    </div>
  );
}
