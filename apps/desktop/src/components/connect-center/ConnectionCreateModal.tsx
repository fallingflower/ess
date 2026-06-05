import { Alert, Modal, Segmented, Form } from "antd";
import { useMemo } from "react";
import { getDesktopText } from "../../model";
import { DiscoveryConnectPanel } from "./DiscoveryConnectPanel";
import { ManualConnectForm } from "./ManualConnectForm";
import type { ConnectionCreateModalProps, ManualConnectFormValues } from "./types";
import { buildManualDefaults } from "./utils";

export function ConnectionCreateModal({
  card,
  locale,
  tab,
  modalOpen,
  discoveryRange,
  endpoints,
  selectedEndpointId,
  loadingDiscover,
  loadingManual,
  connectionError,
  form,
  onTabChange,
  onClose,
  onRangeChange,
  onScan,
  onSelectEndpoint,
  onManualConnect,
  onConnectEndpoint
}: ConnectionCreateModalProps) {
  const text = getDesktopText(locale);
  const [boundForm] = Form.useForm<ManualConnectFormValues>();
  const activeForm = form ?? boundForm;
  const selectedEndpoint = useMemo(
    () => endpoints.find((item) => item.id === selectedEndpointId),
    [endpoints, selectedEndpointId]
  );

  return (
    <Modal
      open={modalOpen}
      onCancel={onClose}
      footer={null}
      width={560}
      destroyOnHidden
      forceRender
      className="connect-create-modal"
      afterOpenChange={(opened) => {
        if (opened) {
          activeForm.resetFields();
          activeForm.setFieldsValue(buildManualDefaults(card, selectedEndpoint));
        }
      }}
    >
      <div className="connect-modal-shell">
        <div className="connect-modal-header">
          <div>
            <h3>{locale === "zh" ? `连接 ${card.title}` : `Connect ${card.title}`}</h3>
            <p>{text.connectModalHint}</p>
          </div>
          <Segmented
            className="connect-mode-toggle"
            value={tab}
            onChange={(value) => {
              const nextTab = value as typeof tab;
              onTabChange(nextTab);
              if (nextTab === "manual") {
                activeForm.setFieldsValue(buildManualDefaults(card, selectedEndpoint));
              }
            }}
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
          <DiscoveryConnectPanel
            locale={locale}
            discoveryRange={discoveryRange}
            endpoints={endpoints}
            selectedEndpointId={selectedEndpointId}
            loadingDiscover={loadingDiscover}
            onRangeChange={onRangeChange}
            onScan={onScan}
            onSelectEndpoint={onSelectEndpoint}
            onConnectEndpoint={onConnectEndpoint}
          />
        ) : null}

        {tab === "manual" ? (
          <ManualConnectForm
            card={card}
            locale={locale}
            form={activeForm}
            loadingManual={loadingManual}
            onManualConnect={async (payload) => {
              const ok = await onManualConnect(payload);
              if (ok) {
                onClose();
              }
              return ok;
            }}
          />
        ) : null}
      </div>
    </Modal>
  );
}
