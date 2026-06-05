import { Button, Input, List, Tag } from "antd";
import { RadarChartOutlined } from "@ant-design/icons";
import type { DeviceEndpoint } from "@shared/contracts";
import { getDesktopText, getDiscoveryLabel, getStatusColor, type UiLocale } from "../../model";

export function DiscoveryConnectPanel({
  locale,
  discoveryRange,
  endpoints,
  selectedEndpointId,
  loadingDiscover,
  onRangeChange,
  onScan,
  onSelectEndpoint,
  onConnectEndpoint
}: {
  locale: UiLocale;
  discoveryRange: string;
  endpoints: DeviceEndpoint[];
  selectedEndpointId: string;
  loadingDiscover: boolean;
  onRangeChange: (value: string) => void;
  onScan: () => void;
  onSelectEndpoint: (id: string) => void;
  onConnectEndpoint: (endpointId: string) => Promise<void>;
}) {
  const text = getDesktopText(locale);

  return (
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
              {text.connectNow}
            </Button>
          </List.Item>
        )}
      />
    </div>
  );
}
