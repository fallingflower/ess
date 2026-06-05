import type { DeviceTypeId } from "@shared/contracts";

export interface BusinessPagePreset {
  module: DeviceTypeId;
  key: string;
  title: string;
  description: string;
}

export const commonBusinessPresets: BusinessPagePreset[] = [
  {
    module: "localems",
    key: "overview",
    title: "Overview",
    description: "Runtime metrics, overview cards, and summary widgets."
  },
  {
    module: "bms",
    key: "alarms",
    title: "Alarms",
    description: "Alarm list, acknowledgement workflow, and event filters."
  },
  {
    module: "pcs",
    key: "parameters",
    title: "Parameters",
    description: "Parameter configuration, validation, and save workflow."
  }
];
