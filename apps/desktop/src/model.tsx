import type { DeviceModuleCard } from "@shared/contracts";
import type { ModuleLocale } from "@shared/device-core";
import { desktopModuleRegistry } from "./module-registry";

export * from "./desktop-shell/types";
export * from "./desktop-shell/text";
export * from "./desktop-shell/navigation";
export * from "./desktop-shell/status";
export * from "./desktop-shell/connection";

export function getInitialDeviceCards(locale: ModuleLocale) {
  return desktopModuleRegistry.getDeviceCards(locale);
}

export function localizeDeviceCards(cards: DeviceModuleCard[], locale: ModuleLocale) {
  return desktopModuleRegistry.hydrateDeviceCards(cards, locale);
}
