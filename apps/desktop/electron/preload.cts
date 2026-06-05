const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("bridge", {
  getPlatformSummary: () => ipcRenderer.invoke("platform:summary"),
  getDeviceModules: () => ipcRenderer.invoke("device:modules"),
  getDefaultDiscoveryRange: () => ipcRenderer.invoke("device:default-range"),
  discoverDevices: (request: {
    type: string;
    range?: string;
    port?: number;
    timeoutMs?: number;
  }) => ipcRenderer.invoke("device:discover", request),
  getRecentConnections: (type: string) => ipcRenderer.invoke("device:recent", type),
  connectDevice: (endpointId: string) => ipcRenderer.invoke("device:connect", endpointId),
  connectDeviceManual: (payload: {
    type: string;
    ip: string;
    port: string;
    protocol: string;
    username: string;
    password: string;
  }) => ipcRenderer.invoke("device:connect-manual", payload),
  disconnectWorkspaceSession: (sessionId: string) => ipcRenderer.invoke("workspace:disconnect", sessionId),
  ensureWorkspaceSession: (payload: {
    module: string;
    targetName: string;
    ip: string;
    port: number;
    transport: string;
    protocol: string;
    site: string;
    status: "connecting" | "connected" | "warning" | "offline" | "error" | "disconnected";
  }) => ipcRenderer.invoke("workspace:ensure-session", payload),
  getWorkspaceSessions: () => ipcRenderer.invoke("workspace:list"),
  getWorkspaceSession: (sessionId: string) => ipcRenderer.invoke("workspace:get", sessionId),
  openWorkspaceWindow: (sessionId: string) => ipcRenderer.invoke("workspace:open-window", sessionId),
  openWorkspaceWindowBySession: (session: unknown) => ipcRenderer.invoke("workspace:open-window-by-session", session),
  showWorkspaceContextMenu: (payload: unknown) => ipcRenderer.invoke("workspace:show-context-menu", payload),
  getWindowContext: () => ipcRenderer.invoke("window:context"),
  login: (username: string, password: string) =>
    ipcRenderer.invoke("platform:login", { username, password }),
  getPortalSites: () => ipcRenderer.invoke("portal:sites"),
  openModule: (moduleKey: string) => ipcRenderer.invoke("app:open-module", moduleKey)
});
