import { Button, Form, Input } from "antd";
import type { DeviceModuleCard, ManualConnectPayload } from "@shared/contracts";
import { getDesktopText, type UiLocale } from "../../model";
import type { ManualConnectFormValues } from "./types";

export function ManualConnectForm({
  card,
  locale,
  form,
  loadingManual,
  onManualConnect
}: {
  card: DeviceModuleCard;
  locale: UiLocale;
  form: ReturnType<typeof Form.useForm<ManualConnectFormValues>>[0];
  loadingManual: boolean;
  onManualConnect: (payload: ManualConnectPayload) => Promise<boolean>;
}) {
  const text = getDesktopText(locale);

  return (
    <div className="connect-modal-panel">
      <Form
        form={form}
        layout="vertical"
        className="connect-modal-form"
        onFinish={async (values) => {
          const ok = await onManualConnect(values);
          if (ok) {
            form.resetFields(["password"]);
          }
        }}
      >
        <Form.Item name="type" hidden>
          <Input />
        </Form.Item>
        <Form.Item name="alias" label={text.aliasLabel}>
          <Input placeholder={`${card.title}-01`} />
        </Form.Item>
        <Form.Item name="ip" label="IP" rules={[{ required: true, message: text.ipRequired }]}>
          <Input />
        </Form.Item>
        <div className="connect-modal-form-inline">
          <Form.Item name="port" label="Port" rules={[{ required: true, message: text.portRequired }]}>
            <Input />
          </Form.Item>
          <Form.Item
            name="protocol"
            label="Protocol"
            rules={[{ required: true, message: text.protocolRequired }]}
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
          {text.connectImmediately}
        </Button>
      </Form>
    </div>
  );
}
