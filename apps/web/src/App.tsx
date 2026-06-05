import { useEffect, useState } from "react";
import type { PlatformSummary } from "@shared/contracts";
import { platformSummary } from "@shared/contracts";
import { HmiApp } from "@shared/hmi";
import { createBrowserGateway } from "@shared/sdk";

export function App() {
  const [summary, setSummary] = useState<PlatformSummary | null>(platformSummary);

  useEffect(() => {
    const gateway = createBrowserGateway();
    void gateway.getPlatformSummary().then(setSummary);
  }, []);

  return (
    <HmiApp
      shellLabel="Cloud Operations Portal"
      releaseChannel="browser-web"
      summary={summary}
      mode="web"
    />
  );
}
