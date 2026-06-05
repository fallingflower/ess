import type { MenuProps } from "antd";
import { AppstoreOutlined, CloudOutlined, ToolOutlined } from "@ant-design/icons";
import type { DeviceModuleCard, DeviceTypeId } from "@shared/contracts";

export type NavKey = "overview" | "workspace" | "cloud";
export type ConnectTab = "manual" | "discover" | "recent";
export type UiLocale = "zh" | "en";
export type WindowContext = { mode: "main" } | { mode: "standalone"; sessionId: string };

export interface DesktopText {
  appName: string;
  appSubtitle: string;
  navOverview: string;
  navWorkspace: string;
  navCloud: string;
  statusConnected: string;
  statusDisconnected: string;
  statusConnecting: string;
  statusOnline: string;
  statusWarning: string;
  statusOffline: string;
  statusError: string;
  clickToConnect: string;
  connectDevice: string;
  connectionCenter: string;
  manualConnect: string;
  autoConnect: string;
  recentConnect: string;
  scanRange: string;
  startScan: string;
  scanning: string;
  endpointEmpty: string;
  endpointHint: string;
  endpointSite: string;
  endpointProtocol: string;
  connectedSessions: string;
  activeSessionHint: string;
  disconnectSession: string;
  noSessionYet: string;
  backToDevices: string;
  testAndConnect: string;
  quickReconnect: string;
  enterAfterConnected: string;
  cloudTitle: string;
  cloudHint: string;
  workspaceEmptyTitle: string;
  workspaceEmptyHint: string;
  connectionState: string;
  windowMode: string;
  sessionTime: string;
  mainWindow: string;
  detachedWindow: string;
  running: string;
  openInWindow: string;
  adminUser: string;
  chinese: string;
  english: string;
  dark: string;
  light: string;
  footerAgent: string;
  footerServer: string;
  defaultRange: string;
  connectFailed: string;
}

const zhText: DesktopText = {
  appName: "统一储能上位机平台",
  appSubtitle: "连接中心、工作台与云端入口统一桌面壳层",
  navOverview: "连接中心",
  navWorkspace: "工作台",
  navCloud: "云端入口",
  statusConnected: "已连接",
  statusDisconnected: "未连接",
  statusConnecting: "连接中",
  statusOnline: "在线",
  statusWarning: "告警",
  statusOffline: "离线",
  statusError: "错误",
  clickToConnect: "点击卡片进入连接中心",
  connectDevice: "连接设备",
  connectionCenter: "连接中心",
  manualConnect: "手动连接",
  autoConnect: "自动发现",
  recentConnect: "最近连接",
  scanRange: "扫描范围",
  startScan: "开始扫描",
  scanning: "扫描中",
  endpointEmpty: "暂无发现设备",
  endpointHint: "请先执行自动扫描，或使用手动连接录入设备地址。",
  endpointSite: "站点",
  endpointProtocol: "协议",
  connectedSessions: "已连接会话",
  activeSessionHint: "连接成功后会自动进入工作台，同时保留会话供多窗口复用。",
  disconnectSession: "断开",
  noSessionYet: "当前还没有已连接会话",
  backToDevices: "返回设备入口",
  testAndConnect: "测试并连接",
  quickReconnect: "快速重连",
  enterAfterConnected: "连接成功后直接进入对应上位机工作区",
  cloudTitle: "云端入口",
  cloudHint: "预留项目、站点、配置、版本和远程服务入口。",
  workspaceEmptyTitle: "工作台暂无连接",
  workspaceEmptyHint: "设备连接成功后，这里会以标签页形式展示所有会话。",
  connectionState: "连接状态",
  windowMode: "窗口模式",
  sessionTime: "更新时间",
  mainWindow: "主窗口",
  detachedWindow: "独立窗口",
  running: "运行中",
  openInWindow: "新窗口打开",
  adminUser: "管理员",
  chinese: "中文",
  english: "EN",
  dark: "深色",
  light: "浅色",
  footerAgent: "Agent",
  footerServer: "Server",
  defaultRange: "默认网段",
  connectFailed: "连接失败"
};

const enText: DesktopText = {
  appName: "Unified ESS HMI Platform",
  appSubtitle: "Desktop shell for the connection center, workspace, and cloud portal",
  navOverview: "Connections",
  navWorkspace: "Workspace",
  navCloud: "Cloud",
  statusConnected: "Connected",
  statusDisconnected: "Disconnected",
  statusConnecting: "Connecting",
  statusOnline: "Online",
  statusWarning: "Warning",
  statusOffline: "Offline",
  statusError: "Error",
  clickToConnect: "Open the connection center",
  connectDevice: "Connect Device",
  connectionCenter: "Connection Center",
  manualConnect: "Manual",
  autoConnect: "Discovery",
  recentConnect: "Recent",
  scanRange: "Scan Range",
  startScan: "Start Scan",
  scanning: "Scanning",
  endpointEmpty: "No devices discovered",
  endpointHint: "Run discovery first, or connect manually with a direct host and port.",
  endpointSite: "Site",
  endpointProtocol: "Protocol",
  connectedSessions: "Connected Sessions",
  activeSessionHint: "Successful connections enter the workspace and stay reusable across windows.",
  disconnectSession: "Disconnect",
  noSessionYet: "No connected sessions yet",
  backToDevices: "Back to device types",
  testAndConnect: "Test and Connect",
  quickReconnect: "Reconnect",
  enterAfterConnected: "Successful connections open the workstation immediately",
  cloudTitle: "Cloud Entry",
  cloudHint: "Reserved for projects, sites, configuration, releases, and remote services.",
  workspaceEmptyTitle: "No active workspace",
  workspaceEmptyHint: "Connected HMIs appear here as reusable tabs.",
  connectionState: "Connection State",
  windowMode: "Window Mode",
  sessionTime: "Updated At",
  mainWindow: "Main Window",
  detachedWindow: "Detached Window",
  running: "Running",
  openInWindow: "Open in New Window",
  adminUser: "Admin",
  chinese: "中文",
  english: "EN",
  dark: "Dark",
  light: "Light",
  footerAgent: "Agent",
  footerServer: "Server",
  defaultRange: "Default Range",
  connectFailed: "Connection failed"
};

export function getDesktopText(locale: UiLocale) {
  return locale === "zh" ? zhText : enText;
}

export function createMenuItems(locale: UiLocale): MenuProps["items"] {
  const text = getDesktopText(locale);
  return [
    { key: "overview", icon: <AppstoreOutlined />, label: text.navOverview },
    { key: "workspace", icon: <ToolOutlined />, label: text.navWorkspace },
    { key: "cloud", icon: <CloudOutlined />, label: text.navCloud }
  ];
}

export const staticDeviceCards: Omit<DeviceModuleCard, "connectionState">[] = [
  {
    id: "localems",
    title: "LocalEMS",
    subtitle: "本地能源管理系统",
    description: "站级总览、状态监控、参数配置与调试运维入口。",
    accent: "blue",
    tags: ["监控", "配置", "调试"],
    targetName: undefined
  },
  {
    id: "bms",
    title: "BMS",
    subtitle: "电池管理系统",
    description: "簇级状态、保护策略、诊断链路与接入能力管理。",
    accent: "green",
    tags: ["状态", "保护", "诊断"],
    targetName: undefined
  },
  {
    id: "pcs",
    title: "PCS",
    subtitle: "变流器系统",
    description: "功率控制、运行模式、并机联动与调试通道管理。",
    accent: "gold",
    tags: ["功率", "模式", "联动"],
    targetName: undefined
  }
];

export function getStatusColor(state: string) {
  if (state === "connected" || state === "online") return "success";
  if (state === "warning") return "warning";
  if (state === "error") return "error";
  if (state === "connecting") return "processing";
  if (state === "offline" || state === "disconnected") return "default";
  return "default";
}

export function getCardStatusLabel(card: DeviceModuleCard, locale: UiLocale) {
  const text = getDesktopText(locale);
  return card.connectionState === "connected" ? text.statusConnected : text.statusDisconnected;
}

export function getDiscoveryLabel(state: string, locale: UiLocale) {
  const text = getDesktopText(locale);
  if (state === "online") return text.statusOnline;
  if (state === "warning") return text.statusWarning;
  if (state === "offline") return text.statusOffline;
  return state;
}

export function getSessionStatusLabel(state: string, locale: UiLocale) {
  const text = getDesktopText(locale);
  if (state === "connected") return text.statusConnected;
  if (state === "connecting") return text.statusConnecting;
  if (state === "warning") return text.statusWarning;
  if (state === "offline") return text.statusOffline;
  if (state === "error") return text.statusError;
  if (state === "disconnected") return text.statusDisconnected;
  return state;
}

export function getDefaultPort(type: DeviceTypeId) {
  return type === "localems" ? "443" : "502";
}

export function getDefaultProtocol(type: DeviceTypeId) {
  if (type === "localems") return "HTTPS";
  if (type === "pcs") return "Modbus TCP";
  return "TCP Gateway";
}
