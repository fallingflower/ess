import type { DeviceTypeId } from "@shared/contracts";

export interface ConfigFieldDefinition {
  key: string;
  label: string;
  type: "string" | "number" | "boolean" | "enum";
  required: boolean;
}

export interface ConfigSectionDefinition {
  key: string;
  title: string;
  description: string;
  fields: ConfigFieldDefinition[];
}

export interface ModuleConfigProfile {
  module: DeviceTypeId;
  version: string;
  sections: ConfigSectionDefinition[];
}

export function createConfigProfileSummary(profile: ModuleConfigProfile) {
  return {
    module: profile.module,
    version: profile.version,
    sectionCount: profile.sections.length,
    fieldCount: profile.sections.reduce(
      (total, section) => total + section.fields.length,
      0
    )
  };
}
