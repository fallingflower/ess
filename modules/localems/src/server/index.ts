import { localemsConfigProfile } from "../models/index.js";

export function getLocalemsServerSnapshot() {
  return {
    module: "localems",
    configProfileVersion: localemsConfigProfile.version,
    capabilities: ["overview", "config", "alarms"]
  };
}
