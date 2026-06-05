import type { DeviceModuleCard } from "@shared/contracts";
import { getDesktopText } from "./text";
import type { UiLocale } from "./types";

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
