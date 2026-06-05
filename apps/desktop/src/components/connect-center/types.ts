import type {
  DeviceEndpoint,
  DeviceModuleCard,
  ManualConnectPayload,
  RecentConnectionRecord,
  WorkspaceSession
} from "@shared/contracts";
import type { FormInstance } from "antd";
import type { ConnectTab, UiLocale } from "../../model";

export interface ManualConnectFormValues extends ManualConnectPayload {
  alias?: string;
}

export interface ConnectCenterPageProps {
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
}

export interface ConnectionCreateModalProps {
  card: DeviceModuleCard;
  locale: UiLocale;
  tab: ConnectTab;
  modalOpen: boolean;
  discoveryRange: string;
  endpoints: DeviceEndpoint[];
  selectedEndpointId: string;
  loadingDiscover: boolean;
  loadingManual: boolean;
  connectionError?: string | null;
  form: FormInstance<ManualConnectFormValues>;
  onTabChange: (nextTab: ConnectTab) => void;
  onClose: () => void;
  onRangeChange: (value: string) => void;
  onScan: () => void;
  onSelectEndpoint: (id: string) => void;
  onManualConnect: (payload: ManualConnectPayload) => Promise<boolean>;
  onConnectEndpoint: (endpointId: string) => Promise<void>;
}
