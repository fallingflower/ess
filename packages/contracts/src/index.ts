import { z } from "zod";

export const healthResponseSchema = z.object({
  status: z.literal("ok"),
  service: z.string()
});

export type HealthResponse = z.infer<typeof healthResponseSchema>;

export type ProductModule = "localems" | "pcs" | "bms" | "cloud";

export type AppEntry =
  | "portal"
  | "site-hub"
  | "localems"
  | "pcs"
  | "bms"
  | "cloud-console"
  | "projects"
  | "sites"
  | "users"
  | "versions"
  | "messages"
  | "logs"
  | "agent"
  | "debug"
  | "history";

export type PlatformMode = "desktop" | "web";
export type Locale = "zh-CN" | "en-US";
export type ThemeMode = "dark" | "light";
export type UserRole = "admin" | "visitor" | "ops";
export type DeviceTypeId = "localems" | "bms" | "pcs";
export type DiscoveryState = "online" | "warning" | "offline";
export type DeviceConnectionState = "connected" | "disconnected";
export type TransportType = "https" | "modbus-tcp" | "tcp";

export interface DeviceModuleCard {
  id: DeviceTypeId;
  title: string;
  subtitle: string;
  description: string;
  accent: "blue" | "green" | "gold";
  tags: string[];
  connectionState: DeviceConnectionState;
  targetName?: string;
}

export interface DeviceEndpoint {
  id: string;
  type: DeviceTypeId;
  name: string;
  ip: string;
  port: number;
  protocol: string;
  state: DiscoveryState;
  site: string;
  note: string;
  lastCheckedAt?: string;
}

export interface RecentConnectionRecord {
  id: string;
  type: DeviceTypeId;
  name: string;
  ip: string;
  port: number;
  protocol: string;
  lastUsed: string;
}

export interface DeviceDiscoveryRequest {
  type: DeviceTypeId;
  range?: string;
  port?: number;
  timeoutMs?: number;
}

export interface ManualConnectPayload {
  type: DeviceTypeId;
  ip: string;
  port: string;
  protocol: string;
  username: string;
  password: string;
}

export interface DeviceConnectResult {
  ok: boolean;
  module: DeviceTypeId;
  targetName: string;
  sessionId: string;
  error?: string;
}

export interface DeviceDisconnectResult {
  ok: boolean;
  sessionId: string;
  error?: string;
}

export interface WorkspaceSession {
  sessionId: string;
  module: DeviceTypeId;
  title: string;
  targetName: string;
  ip: string;
  port: number;
  transport: TransportType;
  protocol: string;
  site: string;
  status: "connecting" | "connected" | "warning" | "offline" | "error" | "disconnected";
  detached: boolean;
  updatedAt: string;
  lastError?: string;
}

export interface PlatformSummary {
  desktop: string;
  server: string;
  contracts: string;
  agent: string;
}

export interface SiteRecord {
  id: string;
  name: string;
  code: string;
  region: string;
  status: "online" | "warning" | "offline";
  devices: number;
  lastSync: string;
}

export interface NavItem {
  key: string;
  label: string;
  description: string;
}

export interface FeatureCard {
  title: string;
  value: string;
  description: string;
}

export interface DeviceRecord {
  id: string;
  name: string;
  protocol: string;
  line: string;
  status: "online" | "warning" | "offline";
  lastSeen: string;
}

export interface AlarmRecord {
  id: string;
  level: "critical" | "major" | "minor";
  title: string;
  source: string;
  time: string;
  status: "active" | "acked" | "closed";
}

export interface ParameterGroup {
  id: string;
  title: string;
  description: string;
  items: Array<{
    key: string;
    label: string;
    value: string;
    unit?: string;
  }>;
}

export interface EntryRecord {
  key: AppEntry;
  label: string;
  description: string;
  status: "planned" | "ready";
  target: string;
}

export interface ProjectRecord {
  id: string;
  name: string;
  owner: string;
  sites: number;
  status: "active" | "pending" | "maintenance";
  version: string;
  updatedAt: string;
}

export interface VersionRecord {
  id: string;
  name: string;
  scope: "desktop" | "portal" | "agent";
  stage: "released" | "rolling" | "planned";
  target: string;
  date: string;
}

export interface UserRecord {
  id: string;
  name: string;
  role: string;
  department: string;
  status: "enabled" | "disabled";
}

export interface ActivityRecord {
  id: string;
  title: string;
  detail: string;
  time: string;
  kind: "site" | "version" | "alarm" | "login";
}

export interface AgentStatusRecord {
  name: string;
  status: "healthy" | "warning" | "offline";
  value: string;
  note: string;
}

export interface LocalEmsMetric {
  key: string;
  labelZh: string;
  labelEn: string;
  value: string;
  unit?: string;
  tone: "normal" | "warning" | "danger";
}

export interface LocalEmsPoint {
  name: string;
  description: string;
  rawValue: string;
  displayValue: string;
  category: "status" | "config" | "debug";
}

export interface AutoTestItem {
  name: string;
  result: "pass" | "fail" | "pending";
  detail: string;
}

export interface ClusterNode {
  label: string;
  role: "master" | "slave" | "standalone";
  ip: string;
  status: "online" | "offline" | "syncing";
}

export const platformSummary: PlatformSummary = {
  desktop: "Electron shell + React renderer + secure preload IPC",
  server: "Node.js services for identity, sites, releases and cloud management",
  contracts: "Shared TypeScript contracts for desktop, web, server and agent",
  agent: "Reserved for protocol adapters, telemetry collection, offline cache and diagnostics"
};

export const featureCards: FeatureCard[] = [
  {
    title: "Managed Sites",
    value: "12",
    description: "Unified project and site access across cloud and desktop"
  },
  {
    title: "LocalEMS Devices",
    value: "286",
    description: "Field devices and edge nodes currently included in the rollout"
  },
  {
    title: "Open Alarms",
    value: "08",
    description: "Issues waiting for acknowledgement, dispatch or intervention"
  },
  {
    title: "Portal Coverage",
    value: "100%",
    description: "Cloud portal with login, project and site entry completed in phase one"
  }
];

export const siteRecords: SiteRecord[] = [
  {
    id: "SITE-001",
    name: "淮远储能厂站",
    code: "HYCN",
    region: "安徽",
    status: "online",
    devices: 26,
    lastSync: "2 min ago"
  },
  {
    id: "SITE-002",
    name: "临港储能站",
    code: "LGCN",
    region: "上海",
    status: "warning",
    devices: 18,
    lastSync: "12 min ago"
  },
  {
    id: "SITE-003",
    name: "海盐储能站",
    code: "HYCN-2",
    region: "浙江",
    status: "offline",
    devices: 14,
    lastSync: "1 h ago"
  }
];

export const navItems: NavItem[] = [
  { key: "overview", label: "概览", description: "平台、站点与运行态势总览" },
  { key: "localems", label: "LocalEMS", description: "实时监控、参数配置、调试运维" },
  { key: "sites", label: "项目站点", description: "项目、站点与设备入口管理" },
  { key: "portal", label: "云端门户", description: "登录后项目、站点入口与管理后台" },
  { key: "pcs", label: "PCS", description: "预留入口，后续接入" },
  { key: "bms", label: "BMS", description: "预留入口，后续接入" }
];

export const deviceRecords: DeviceRecord[] = [
  {
    id: "DEV-001",
    name: "1#PCS",
    protocol: "Modbus TCP",
    line: "A区",
    status: "online",
    lastSeen: "2 sec ago"
  },
  {
    id: "DEV-014",
    name: "2#BMS簇",
    protocol: "OPC UA",
    line: "B区",
    status: "warning",
    lastSeen: "34 sec ago"
  },
  {
    id: "DEV-032",
    name: "空调控制器",
    protocol: "MQTT",
    line: "辅助系统",
    status: "offline",
    lastSeen: "12 min ago"
  }
];

export const alarmRecords: AlarmRecord[] = [
  {
    id: "ALM-781",
    level: "critical",
    title: "电芯温度超过阈值",
    source: "LocalEMS 站点 1",
    time: "09:42",
    status: "active"
  },
  {
    id: "ALM-768",
    level: "major",
    title: "通信延迟异常",
    source: "PCS 网关",
    time: "09:31",
    status: "acked"
  },
  {
    id: "ALM-744",
    level: "minor",
    title: "参数模板漂移",
    source: "BMS 簇 01",
    time: "08:57",
    status: "active"
  }
];

export const parameterGroups: ParameterGroup[] = [
  {
    id: "safety",
    title: "安全阈值",
    description: "用于本地控制和告警规则的阈值配置",
    items: [
      { key: "temp_high", label: "温度上限", value: "85", unit: "C" },
      { key: "pressure_high", label: "压力上限", value: "4.2", unit: "MPa" },
      { key: "retry_count", label: "重连次数", value: "5" }
    ]
  },
  {
    id: "sampling",
    title: "采样策略",
    description: "遥测频率与数据上送周期配置",
    items: [
      { key: "poll_interval", label: "轮询间隔", value: "500", unit: "ms" },
      { key: "batch_window", label: "批处理窗口", value: "5", unit: "s" },
      { key: "upload_cycle", label: "云端上送周期", value: "30", unit: "s" }
    ]
  }
];

export const entryRecords: EntryRecord[] = [
  {
    key: "portal",
    label: "云端门户",
    description: "登录后项目与站点入口",
    status: "ready",
    target: "/portal"
  },
  {
    key: "site-hub",
    label: "项目/站点中心",
    description: "统一项目、站点与设备入口",
    status: "ready",
    target: "/sites"
  },
  {
    key: "localems",
    label: "LocalEMS",
    description: "一期主业务闭环",
    status: "ready",
    target: "/localems"
  },
  {
    key: "pcs",
    label: "PCS",
    description: "预留入口",
    status: "planned",
    target: "/pcs"
  },
  {
    key: "bms",
    label: "BMS",
    description: "预留入口",
    status: "planned",
    target: "/bms"
  },
  {
    key: "cloud-console",
    label: "管理后台",
    description: "云端管理与权限中心",
    status: "ready",
    target: "/cloud"
  }
];

export const projectRecords: ProjectRecord[] = [
  {
    id: "PRJ-001",
    name: "ESS 华东一期",
    owner: "平台组",
    sites: 12,
    status: "active",
    version: "v2.4.1",
    updatedAt: "10:24"
  },
  {
    id: "PRJ-002",
    name: "ESS 西南示范站",
    owner: "交付组",
    sites: 8,
    status: "maintenance",
    version: "v2.3.8",
    updatedAt: "Yesterday"
  },
  {
    id: "PRJ-003",
    name: "ESS 海外预研",
    owner: "架构组",
    sites: 4,
    status: "pending",
    version: "v3.0.0-beta",
    updatedAt: "Today"
  }
];

export const versionRecords: VersionRecord[] = [
  {
    id: "VER-101",
    name: "Desktop Shell",
    scope: "desktop",
    stage: "rolling",
    target: "LocalEMS, PCS, BMS",
    date: "2026-06-01"
  },
  {
    id: "VER-088",
    name: "Portal Backend",
    scope: "portal",
    stage: "released",
    target: "Projects, sites, logs",
    date: "2026-05-29"
  },
  {
    id: "VER-022",
    name: "Agent Runtime",
    scope: "agent",
    stage: "planned",
    target: "Protocol, cache, upgrade",
    date: "2026-06-08"
  }
];

export const userRecords: UserRecord[] = [
  { id: "USR-001", name: "系统管理员", role: "超级管理员", department: "平台组", status: "enabled" },
  { id: "USR-002", name: "现场工程师", role: "运维工程师", department: "交付组", status: "enabled" },
  { id: "USR-003", name: "审计用户", role: "观察员", department: "质量组", status: "disabled" }
];

export const activityRecords: ActivityRecord[] = [
  {
    id: "ACT-001",
    title: "站点同步完成",
    detail: "淮远储能厂站已同步项目与设备清单",
    time: "09:42",
    kind: "site"
  },
  {
    id: "ACT-002",
    title: "版本发布完成",
    detail: "Desktop Shell v2.0.0 已进入滚动发布",
    time: "09:18",
    kind: "version"
  },
  {
    id: "ACT-003",
    title: "本地告警上报",
    detail: "LocalEMS 发现电芯温度异常",
    time: "08:57",
    kind: "alarm"
  }
];

export const agentStatusRecords: AgentStatusRecord[] = [
  {
    name: "通信链路",
    status: "healthy",
    value: "Connected",
    note: "Electron and Web gateway ready"
  },
  {
    name: "协议适配",
    status: "healthy",
    value: "4 drivers",
    note: "Modbus, OPC UA, MQTT and vendor link"
  },
  {
    name: "离线缓存",
    status: "warning",
    value: "3 pending",
    note: "Network upload paused in two sites"
  }
];

export const localEmsMetrics: LocalEmsMetric[] = [
  {
    key: "activePower",
    labelZh: "系统有功功率",
    labelEn: "Active Power",
    value: "1.42",
    unit: "MW",
    tone: "normal"
  },
  {
    key: "reactivePower",
    labelZh: "系统无功功率",
    labelEn: "Reactive Power",
    value: "0.32",
    unit: "MVar",
    tone: "normal"
  },
  {
    key: "soc",
    labelZh: "SoC 电量",
    labelEn: "State of Charge",
    value: "78",
    unit: "%",
    tone: "warning"
  },
  {
    key: "state",
    labelZh: "整机状态",
    labelEn: "System State",
    value: "运行中",
    tone: "normal"
  }
];

export const localEmsPoints: LocalEmsPoint[] = [
  {
    name: "PCS 有功功率",
    description: "实时有功输出值",
    rawValue: "1420.3",
    displayValue: "1.42 MW",
    category: "status"
  },
  {
    name: "温湿度阈值",
    description: "运行环境阈值参数",
    rawValue: "45",
    displayValue: "45 C",
    category: "config"
  },
  {
    name: "EPO 状态",
    description: "紧急停机联锁状态",
    rawValue: "0",
    displayValue: "Normal",
    category: "debug"
  },
  {
    name: "空调启停",
    description: "辅助系统控制位",
    rawValue: "1",
    displayValue: "On",
    category: "config"
  },
  {
    name: "门禁开关",
    description: "门限位检测状态",
    rawValue: "1",
    displayValue: "Closed",
    category: "status"
  }
];

export const autoTestItems: AutoTestItem[] = [
  { name: "通讯检测", result: "pass", detail: "TCP link stable" },
  { name: "断路器", result: "pass", detail: "Breaker response OK" },
  { name: "门限位", result: "pending", detail: "Waiting for trigger" },
  { name: "水浸", result: "fail", detail: "Sensor timeout" },
  { name: "EPO", result: "pass", detail: "Emergency circuit normal" },
  { name: "空调", result: "pass", detail: "HVAC control ready" }
];

export const clusterNodes: ClusterNode[] = [
  { label: "主机", role: "master", ip: "192.168.1.10", status: "online" },
  { label: "从机 A", role: "slave", ip: "192.168.1.11", status: "syncing" },
  { label: "从机 B", role: "slave", ip: "192.168.1.12", status: "offline" }
];

export const localeLabels = {
  "zh-CN": {
    appName: "统一储能上位机平台",
    loginTitle: "账号登录",
    logout: "退出登录",
    theme: "主题",
    language: "语言"
  },
  "en-US": {
    appName: "Unified ESS HMI Platform",
    loginTitle: "Sign In",
    logout: "Sign Out",
    theme: "Theme",
    language: "Language"
  }
} as const;
