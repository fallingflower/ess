import type { DeviceTypeId } from "@shared/contracts";

export function getDefaultPort(type: DeviceTypeId) {
  return type === "localems" ? "443" : "502";
}

export function getDefaultProtocol(type: DeviceTypeId) {
  if (type === "localems") return "HTTPS";
  if (type === "pcs") return "Modbus TCP";
  return "TCP Gateway";
}
