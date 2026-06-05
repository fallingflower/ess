import type { UiLocale } from "./types";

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
  loadingModules: string;
  recentConnectionsTitle: string;
  recentConnectionsHint: string;
  newConnection: string;
  openWorkspace: string;
  connectNow: string;
  connectModalHint: string;
  aliasLabel: string;
  emptyRecentTitle: string;
  emptyRecentHint: string;
  connectImmediately: string;
  toggleSidebar: string;
  sharedSessionHint: string;
  detachWindowHint: string;
  workspaceExtensionHint: string;
  ipRequired: string;
  portRequired: string;
  protocolRequired: string;
}

const zhText: DesktopText = {
  appName: "统一储能上位机平台",
  appSubtitle: "统一连接中心、工作台与云端入口的桌面外壳",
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
  endpointEmpty: "暂未发现设备",
  endpointHint: "请先执行自动扫描，或使用手动连接录入设备地址。",
  endpointSite: "站点",
  endpointProtocol: "协议",
  connectedSessions: "已连接会话",
  activeSessionHint: "连接成功后自动进入工作台，并保留会话供多窗口复用。",
  disconnectSession: "断开",
  noSessionYet: "当前还没有已连接会话",
  backToDevices: "返回设备入口",
  testAndConnect: "测试并连接",
  quickReconnect: "快速重连",
  enterAfterConnected: "连接成功后直接进入对应工作区",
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
  connectFailed: "连接失败",
  loadingModules: "正在加载设备模块",
  recentConnectionsTitle: "最近连接",
  recentConnectionsHint: "查看最近使用的连接配置，快速回到对应设备工作台。",
  newConnection: "新建连接",
  openWorkspace: "进入工作台",
  connectNow: "连接",
  connectModalHint: "选择连接方式，立即开始设备接入。",
  aliasLabel: "名称",
  emptyRecentTitle: "还没有最近连接记录",
  emptyRecentHint: "点击下方的新建连接，创建第一条设备连接配置。",
  connectImmediately: "立即连接",
  toggleSidebar: "展开或收起菜单",
  sharedSessionHint: "连接由桌面主进程统一维护，主窗口与独立窗口共享同一设备会话。",
  detachWindowHint: "支持从标签页拆分独立窗口，避免重复登录和重复连接设备。",
  workspaceExtensionHint: "这里承载当前上位机业务区，后续可继续挂接 LocalEMS、BMS、PCS 等模块页面。",
  ipRequired: "请输入 IP 地址",
  portRequired: "请输入端口",
  protocolRequired: "请输入协议"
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
  connectFailed: "Connection failed",
  loadingModules: "Loading device modules",
  recentConnectionsTitle: "Recent Connections",
  recentConnectionsHint: "Review recent connection profiles and jump back into the workspace.",
  newConnection: "New Connection",
  openWorkspace: "Open Workspace",
  connectNow: "Connect",
  connectModalHint: "Choose a connection method to start device access.",
  aliasLabel: "Name",
  emptyRecentTitle: "No recent connections yet",
  emptyRecentHint: "Create your first device connection from the action below.",
  connectImmediately: "Connect Now",
  toggleSidebar: "Toggle sidebar",
  sharedSessionHint: "The desktop host maintains one device session that is shared by the main and detached windows.",
  detachWindowHint: "Detach any tab into a standalone window without reconnecting or signing in again.",
  workspaceExtensionHint: "This area hosts the active workstation and can be extended with LocalEMS, BMS, PCS, and more.",
  ipRequired: "Please input IP",
  portRequired: "Please input port",
  protocolRequired: "Please input protocol"
};

export function getDesktopText(locale: UiLocale) {
  return locale === "zh" ? zhText : enText;
}

export function getConnectionCenterTitle(locale: UiLocale, cardTitle: string) {
  return locale === "zh" ? `连接中心 / ${cardTitle}` : `${cardTitle} / Connection Center`;
}
