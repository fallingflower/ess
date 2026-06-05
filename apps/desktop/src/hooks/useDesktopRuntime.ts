import { useEffect, useMemo, useState } from "react";
import type { DeviceModuleCard, PlatformSummary, WorkspaceSession } from "@shared/contracts";
import { platformSummary } from "@shared/contracts";
import { createDesktopGateway } from "@shared/sdk";
import {
  getInitialDeviceCards,
  localizeDeviceCards,
  type UiLocale,
  type WindowContext
} from "../model";

export function useDesktopRuntime(locale: UiLocale) {
  const gateway = useMemo(() => createDesktopGateway(), []);
  const [summary, setSummary] = useState<PlatformSummary | null>(platformSummary);
  const [cards, setCards] = useState<DeviceModuleCard[]>(getInitialDeviceCards("zh"));
  const [workspaceSessions, setWorkspaceSessions] = useState<WorkspaceSession[]>([]);
  const [windowContext, setWindowContext] = useState<WindowContext>({ mode: "main" });
  const [activeWorkspaceSessionId, setActiveWorkspaceSessionId] = useState("");
  const [standaloneSession, setStandaloneSession] = useState<WorkspaceSession | null>(null);
  const [discoveryRange, setDiscoveryRange] = useState("192.168.1.0/24");

  async function refreshCards() {
    try {
      const nextCards = await gateway.getDeviceModules();
      setCards(nextCards.length > 0 ? localizeDeviceCards(nextCards, locale) : getInitialDeviceCards(locale));
    } catch {
      setCards(getInitialDeviceCards(locale));
    }
  }

  async function refreshWorkspaceSessions() {
    try {
      const sessions = await gateway.getWorkspaceSessions();
      setWorkspaceSessions(sessions);

      if (windowContext.mode === "standalone") {
        const matched = sessions.find((item) => item.sessionId === windowContext.sessionId);
        setStandaloneSession(matched ?? null);
      }

      if (sessions.length > 0) {
        setActiveWorkspaceSessionId((current) =>
          current && sessions.some((item) => item.sessionId === current) ? current : sessions[0].sessionId
        );
      } else {
        setActiveWorkspaceSessionId("");
      }
    } catch {
      // Keep current UI if a refresh fails.
    }
  }

  useEffect(() => {
    void gateway.getPlatformSummary().then(setSummary).catch(() => setSummary(platformSummary));
    void gateway
      .getWindowContext()
      .then((context) => {
        setWindowContext(context);
        if (context.mode === "standalone") {
          setActiveWorkspaceSessionId(context.sessionId);
        }
      })
      .catch(() => undefined);

    void gateway
      .getDefaultDiscoveryRange()
      .then(setDiscoveryRange)
      .catch(() => setDiscoveryRange("192.168.1.0/24"));

    void refreshCards();
    void refreshWorkspaceSessions();
  }, [gateway]);

  useEffect(() => {
    if (windowContext.mode !== "main") return;

    const timer = window.setInterval(() => {
      void refreshCards();
      void refreshWorkspaceSessions();
    }, 4000);

    return () => window.clearInterval(timer);
  }, [windowContext.mode, locale]);

  useEffect(() => {
    setCards((current) => localizeDeviceCards(current, locale));
  }, [locale]);

  return {
    gateway,
    summary,
    cards,
    workspaceSessions,
    windowContext,
    activeWorkspaceSessionId,
    standaloneSession,
    discoveryRange,
    setActiveWorkspaceSessionId,
    setDiscoveryRange,
    refreshCards,
    refreshWorkspaceSessions
  };
}
