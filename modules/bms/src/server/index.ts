export function getBmsServerSnapshot() {
  return {
    module: "bms",
    capabilities: ["overview", "alarms", "diagnostics"]
  };
}
