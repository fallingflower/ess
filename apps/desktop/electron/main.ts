import { app, BrowserWindow, ipcMain, Menu } from "electron";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type {
  DeviceDiscoveryRequest,
  EntryRecord,
  ManualConnectPayload,
  PlatformSummary,
  WorkspaceSession
} from "./contracts.js";
import { ConnectionManager } from "./services/connection-manager.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isDev = !app.isPackaged;

type WindowContext =
  | { mode: "main" }
  | { mode: "standalone"; sessionId: string };

const platformSummary: PlatformSummary = {
  desktop: "Electron shell + React renderer + secure preload IPC",
  server: "Node.js services for identity, sites, releases and cloud management",
  contracts: "Shared TypeScript contracts for desktop, web, server and agent",
  agent: "Reserved for protocol adapters, telemetry collection, offline cache and diagnostics"
};

const entryRecords: EntryRecord[] = [
  {
    key: "portal",
    label: "Cloud Portal",
    description: "Project and site portal after login",
    status: "ready",
    target: "/portal"
  },
  {
    key: "site-hub",
    label: "Project / Site Hub",
    description: "Unified project, site and device entry",
    status: "ready",
    target: "/sites"
  },
  {
    key: "localems",
    label: "LocalEMS",
    description: "Phase-one core business module",
    status: "ready",
    target: "/localems"
  },
  {
    key: "pcs",
    label: "PCS",
    description: "Reserved entry",
    status: "planned",
    target: "/pcs"
  },
  {
    key: "bms",
    label: "BMS",
    description: "Reserved entry",
    status: "planned",
    target: "/bms"
  },
  {
    key: "cloud-console",
    label: "Cloud Console",
    description: "Cloud administration and permission center",
    status: "ready",
    target: "/cloud"
  }
];

let mainWindow: BrowserWindow | null = null;
const detachedWindows = new Map<string, BrowserWindow>();
const windowContexts = new Map<number, WindowContext>();
const connectionManager = new ConnectionManager();

function registerWindowContext(win: BrowserWindow, context: WindowContext) {
  const webContentsId = win.webContents.id;
  windowContexts.set(webContentsId, context);

  win.on("closed", () => {
    const saved = windowContexts.get(webContentsId);
    if (saved?.mode === "standalone") {
      connectionManager.setSessionDetached(saved.sessionId, false);
      detachedWindows.delete(saved.sessionId);
    }

    windowContexts.delete(webContentsId);
    if (mainWindow === win) {
      mainWindow = null;
    }
  });
}

function loadWindow(win: BrowserWindow) {
  if (isDev) {
    void win.loadURL("http://localhost:5273");
    win.webContents.openDevTools({ mode: "detach" });
    return;
  }

  void win.loadFile(path.resolve(__dirname, "../dist-renderer/index.html"));
}

function createAppWindow(context: WindowContext) {
  const win = new BrowserWindow({
    width: context.mode === "standalone" ? 1320 : 1440,
    height: 900,
    minWidth: 1200,
    minHeight: 760,
    backgroundColor: "#0f172a",
    webPreferences: {
      preload: path.resolve(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  win.webContents.on("console-message", (_event, level, message) => {
    console.info(`[renderer:${context.mode}:${level}] ${message}`);
  });

  win.webContents.on("did-fail-load", (_event, errorCode, errorDescription, validatedURL) => {
    console.error(
      `[renderer:${context.mode}:load-failed] code=${errorCode} url=${validatedURL} message=${errorDescription}`
    );
  });

  win.webContents.on("render-process-gone", (_event, details) => {
    console.error(`[renderer:${context.mode}:process-gone] reason=${details.reason} exitCode=${details.exitCode}`);
  });

  registerWindowContext(win, context);
  loadWindow(win);
  return win;
}

function createMainWindow() {
  mainWindow = createAppWindow({ mode: "main" });
}

function openStandaloneWindow(sessionId: string) {
  const existing = detachedWindows.get(sessionId);
  if (existing && !existing.isDestroyed()) {
    existing.focus();
    return;
  }

  const session = connectionManager.getWorkspaceSession(sessionId);
  if (!session) {
    return;
  }

  connectionManager.setSessionDetached(sessionId, true);
  const win = createAppWindow({ mode: "standalone", sessionId });
  detachedWindows.set(sessionId, win);
}

function openStandaloneWindowBySession(session: WorkspaceSession) {
  connectionManager.ensureSession({
    ...session,
    detached: true
  });
  openStandaloneWindow(session.sessionId);
}

function showWorkspaceContextMenu(
  targetWindow: BrowserWindow,
  session: WorkspaceSession,
  position?: { x: number; y: number }
) {
  connectionManager.ensureSession(session);
  const menu = Menu.buildFromTemplate([
    {
      label: "Open in New Window",
      click: () => {
        openStandaloneWindowBySession(session);
      }
    }
  ]);

  menu.popup({
    window: targetWindow,
    x: position?.x,
    y: position?.y
  });
}

app.whenReady().then(() => {
  ipcMain.handle("platform:summary", async () => platformSummary);
  ipcMain.handle("device:modules", async () => connectionManager.getDeviceModules());
  ipcMain.handle("device:discover", async (_event, request: DeviceDiscoveryRequest) =>
    connectionManager.discoverDevices(request)
  );
  ipcMain.handle("device:recent", async (_event, type) => connectionManager.getRecentConnections(type));
  ipcMain.handle("device:connect", async (_event, endpointId: string) =>
    connectionManager.connectDiscoveredEndpoint(endpointId)
  );
  ipcMain.handle("device:connect-manual", async (_event, payload: ManualConnectPayload) =>
    connectionManager.connectManual(payload)
  );
  ipcMain.handle("workspace:disconnect", async (_event, sessionId: string) =>
    connectionManager.disconnectSession(sessionId)
  );
  ipcMain.handle("workspace:ensure-session", async (_event, payload) =>
    connectionManager.ensureSession(payload)
  );
  ipcMain.handle("workspace:list", async () => connectionManager.listWorkspaceSessions());
  ipcMain.handle("workspace:get", async (_event, sessionId: string) => connectionManager.getWorkspaceSession(sessionId));
  ipcMain.handle("workspace:open-window", async (_event, sessionId: string) => {
    openStandaloneWindow(sessionId);
    return { ok: true, sessionId };
  });
  ipcMain.handle("workspace:open-window-by-session", async (_event, session: WorkspaceSession) => {
    openStandaloneWindowBySession(session);
    return { ok: true, sessionId: session.sessionId };
  });
  ipcMain.handle("workspace:show-context-menu", async (event, payload: {
    session: WorkspaceSession;
    x: number;
    y: number;
  }) => {
    const targetWindow = BrowserWindow.fromWebContents(event.sender);
    if (!targetWindow) {
      return { ok: false, sessionId: payload.session.sessionId };
    }

    showWorkspaceContextMenu(targetWindow, payload.session, {
      x: payload.x,
      y: payload.y
    });
    return { ok: true, sessionId: payload.session.sessionId };
  });
  ipcMain.handle("window:context", async (event) => windowContexts.get(event.sender.id) ?? { mode: "main" });
  ipcMain.handle("platform:login", async (_event, payload: { username: string }) => ({
    token: `desktop-token-${payload.username || "guest"}`,
    name: payload.username || "Guest"
  }));
  ipcMain.handle("portal:sites", async () =>
    entryRecords.filter((entry) => entry.key !== "pcs" && entry.key !== "bms")
  );
  ipcMain.handle("device:default-range", async () => connectionManager.getDefaultDiscoveryRange());
  ipcMain.handle("app:open-module", async (_event, moduleKey: string) => connectionManager.openModule(moduleKey));

  createMainWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
