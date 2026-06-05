import { useEffect, useState } from "react";
import type { PlatformSummary } from "@shared/contracts";
import { platformSummary } from "@shared/contracts";
import { HmiApp } from "@shared/hmi";
import { deviceModuleCatalog } from "@shared/module-catalog";
import { createBrowserGateway } from "@shared/sdk";

export function App() {
  const [summary, setSummary] = useState<PlatformSummary | null>(platformSummary);
  const webModules = deviceModuleCatalog.listByPlatform("web");

  useEffect(() => {
    const gateway = createBrowserGateway();
    void gateway.getPlatformSummary().then(setSummary);
  }, []);

  return (
    <HmiApp
      shellLabel={`Cloud Operations Portal · ${webModules.length} Modules`}
      releaseChannel="browser-web-modular"
      summary={summary}
      mode="web"
    />
  );
}
