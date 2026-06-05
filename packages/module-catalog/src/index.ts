import { bmsModule } from "@module/bms";
import { localemsModule } from "@module/localems";
import { pcsModule } from "@module/pcs";
import { createBusinessModuleCatalog } from "@shared/workspace-core";

export const deviceBusinessModules = [
  localemsModule,
  bmsModule,
  pcsModule
];

export const deviceModuleCatalog = createBusinessModuleCatalog(
  deviceBusinessModules
);
