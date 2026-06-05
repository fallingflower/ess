import type {
  DeviceConnectionState,
  DeviceModuleCard,
  DeviceTypeId,
  DiscoveryState,
  ManualConnectPayload,
  TransportType,
  WorkspaceSession
} from "@shared/contracts";

export type ModuleLocale = "zh" | "en";
export type RuntimePlatform = "desktop" | "web" | "server" | "agent";
export type ConnectionMode = "manual" | "discover" | "recent";

export interface LocalizedText {
  zh: string;
  en: string;
}

export interface DeviceModuleMeta {
  id: DeviceTypeId;
  title: string;
  accent: DeviceModuleCard["accent"];
  status: "ready" | "planned";
  transport: TransportType;
  subtitle: LocalizedText;
  description: LocalizedText;
  tags: {
    zh: string[];
    en: string[];
  };
  defaultConnection: {
    protocol: string;
    port: string;
  };
  capabilities: string[];
}

export interface DeviceModulePageDefinition {
  key: string;
  title: LocalizedText;
  description: LocalizedText;
  path?: string;
  platforms?: RuntimePlatform[];
}

export interface DeviceModuleNavDefinition {
  key: string;
  title: LocalizedText;
  description: LocalizedText;
  platforms?: RuntimePlatform[];
}

export interface DeviceModuleModelDefinition {
  key: string;
  description: LocalizedText;
}

export interface DeviceModuleServiceDefinition {
  key: string;
  description: LocalizedText;
  sharedCapabilities: string[];
}

export interface DeviceModuleStoreDefinition {
  key: string;
  description: LocalizedText;
}

export interface DeviceModuleWorkflowDefinition {
  key: string;
  description: LocalizedText;
  triggers: string[];
}

export interface DeviceModuleServerRouteDefinition {
  key: string;
  method: "GET" | "POST" | "PUT" | "DELETE";
  path: string;
  description: LocalizedText;
  permission: string;
}

export interface DeviceModuleDesktopContribution {
  enabled: boolean;
  entryKey: string;
  connectionModes: ConnectionMode[];
  workspace: {
    defaultTab: string;
    supportsDetachedWindow: boolean;
  };
}

export interface DeviceModuleWebContribution {
  enabled: boolean;
  portalKey: string;
  siteEntryPath: string;
  projectEntryPath: string;
}

export interface DeviceModuleServerContribution {
  enabled: boolean;
  basePath: string;
  routes: DeviceModuleServerRouteDefinition[];
}

export interface DeviceModuleAgentContribution {
  enabled: boolean;
  driverKey: string;
  protocols: TransportType[];
  collectors: string[];
}

export interface DeviceDiscoveryContext {
  range?: string;
  timeoutMs?: number;
}

export interface DeviceAdapter {
  discover?(context: DeviceDiscoveryContext): Promise<Array<{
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
  }>>;
  connectManual?(payload: ManualConnectPayload): Promise<{
    ok: boolean;
    sessionId: string;
    targetName: string;
    error?: string;
  }>;
  openSession?(session: WorkspaceSession): Promise<void>;
}

export interface DeviceModuleManifest {
  meta: DeviceModuleMeta;
  navigation: DeviceModuleNavDefinition[];
  pages: DeviceModulePageDefinition[];
  permissions: string[];
  supportedPlatforms: RuntimePlatform[];
  sharedCapabilities: string[];
  desktop?: DeviceModuleDesktopContribution;
  web?: DeviceModuleWebContribution;
  server?: DeviceModuleServerContribution;
  agent?: DeviceModuleAgentContribution;
  createAdapter?: () => DeviceAdapter;
}

export interface DeviceBusinessModule {
  manifest: DeviceModuleManifest;
  models: DeviceModuleModelDefinition[];
  services: DeviceModuleServiceDefinition[];
  stores: DeviceModuleStoreDefinition[];
  workflows: DeviceModuleWorkflowDefinition[];
  sharedPackages: string[];
  runtime?: {
    serverSnapshot?: Record<string, unknown>;
    agentSummary?: {
      driverKey: string;
      capabilities: string[];
    };
  };
}

export function getLocalizedText(text: LocalizedText, locale: ModuleLocale) {
  return locale === "zh" ? text.zh : text.en;
}

export function getLocalizedTags(
  tags: DeviceModuleMeta["tags"],
  locale: ModuleLocale
) {
  return locale === "zh" ? tags.zh : tags.en;
}

export function supportsPlatform(
  manifest: DeviceModuleManifest,
  platform: RuntimePlatform
) {
  return manifest.supportedPlatforms.includes(platform);
}

export function buildDeviceCard(
  manifest: DeviceModuleManifest,
  locale: ModuleLocale,
  connectionState: DeviceConnectionState = "disconnected",
  targetName?: string
): DeviceModuleCard {
  return {
    id: manifest.meta.id,
    title: manifest.meta.title,
    subtitle: getLocalizedText(manifest.meta.subtitle, locale),
    description: getLocalizedText(manifest.meta.description, locale),
    accent: manifest.meta.accent,
    tags: getLocalizedTags(manifest.meta.tags, locale),
    connectionState,
    targetName
  };
}
