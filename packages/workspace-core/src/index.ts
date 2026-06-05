import type { DeviceModuleCard, DeviceTypeId } from "@shared/contracts";
import {
  buildDeviceCard,
  supportsPlatform,
  type DeviceBusinessModule,
  type DeviceModuleAgentContribution,
  type DeviceModuleManifest,
  type DeviceModuleServerContribution,
  type ModuleLocale,
  type RuntimePlatform
} from "@shared/device-core";

export interface ModuleRegistry {
  list(): DeviceModuleManifest[];
  getManifest(id: DeviceTypeId): DeviceModuleManifest | undefined;
  getDeviceCards(locale: ModuleLocale): DeviceModuleCard[];
  hydrateDeviceCards(cards: DeviceModuleCard[], locale: ModuleLocale): DeviceModuleCard[];
}

export interface BusinessModuleCatalog {
  listModules(): DeviceBusinessModule[];
  listManifests(): DeviceModuleManifest[];
  listByPlatform(platform: RuntimePlatform): DeviceBusinessModule[];
  getModule(id: DeviceTypeId): DeviceBusinessModule | undefined;
  getManifest(id: DeviceTypeId): DeviceModuleManifest | undefined;
  getServerContributions(): Array<{
    manifest: DeviceModuleManifest;
    contribution: DeviceModuleServerContribution;
  }>;
  getAgentContributions(): Array<{
    manifest: DeviceModuleManifest;
    contribution: DeviceModuleAgentContribution;
  }>;
  createPlatformRegistry(platform: RuntimePlatform): ModuleRegistry;
}

export function createModuleRegistry(manifests: DeviceModuleManifest[]): ModuleRegistry {
  const byId = new Map(manifests.map((manifest) => [manifest.meta.id, manifest]));

  return {
    list() {
      return manifests;
    },
    getManifest(id) {
      return byId.get(id);
    },
    getDeviceCards(locale) {
      return manifests.map((manifest) => buildDeviceCard(manifest, locale));
    },
    hydrateDeviceCards(cards, locale) {
      return cards.map((card) => {
        const manifest = byId.get(card.id);
        if (!manifest) {
          return card;
        }

        return buildDeviceCard(manifest, locale, card.connectionState, card.targetName);
      });
    }
  };
}

export function createBusinessModuleCatalog(
  modules: DeviceBusinessModule[]
): BusinessModuleCatalog {
  const byId = new Map(modules.map((module) => [module.manifest.meta.id, module]));

  return {
    listModules() {
      return modules;
    },
    listManifests() {
      return modules.map((module) => module.manifest);
    },
    listByPlatform(platform) {
      return modules.filter((module) => supportsPlatform(module.manifest, platform));
    },
    getModule(id) {
      return byId.get(id);
    },
    getManifest(id) {
      return byId.get(id)?.manifest;
    },
    getServerContributions() {
      return modules.flatMap((module) =>
        module.manifest.server
          ? [{ manifest: module.manifest, contribution: module.manifest.server }]
          : []
      );
    },
    getAgentContributions() {
      return modules.flatMap((module) =>
        module.manifest.agent
          ? [{ manifest: module.manifest, contribution: module.manifest.agent }]
          : []
      );
    },
    createPlatformRegistry(platform) {
      return createModuleRegistry(
        modules
          .map((module) => module.manifest)
          .filter((manifest) => supportsPlatform(manifest, platform))
      );
    }
  };
}
