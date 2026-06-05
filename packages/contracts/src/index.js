import { z } from "zod";
export const healthResponseSchema = z.object({
    status: z.literal("ok"),
    service: z.string()
});
export const platformSummary = {
    desktop: "Electron shell + React renderer + secure preload IPC",
    server: "Node.js service for identity, device metadata, policy and remote ops",
    contracts: "Shared TypeScript contracts for API, IPC and domain models",
    agent: "Reserved for local protocol adapters and telemetry collection"
};
export const navItems = [
    { key: "dashboard", label: "Overview", description: "Platform summary and operating posture" },
    { key: "devices", label: "Device Mgmt", description: "Registry, status and maintenance actions" },
    { key: "monitoring", label: "Monitoring", description: "Telemetry, alarms and line health" },
    { key: "parameters", label: "Parameters", description: "Configuration templates and runtime values" }
];
export const statusCards = [
    {
        title: "Connected Sites",
        value: "12",
        description: "Managed plants and workshops connected to the platform"
    },
    {
        title: "Managed Devices",
        value: "286",
        description: "PLC, gateways, meters and field devices tracked centrally"
    },
    {
        title: "Open Alarms",
        value: "08",
        description: "Active issues requiring confirmation or remote intervention"
    },
    {
        title: "Policy Coverage",
        value: "94%",
        description: "Devices synced with approved parameter templates"
    }
];
export const deviceRecords = [
    {
        id: "DEV-001",
        name: "Boiler PLC",
        protocol: "Modbus TCP",
        line: "Line A",
        status: "online",
        lastSeen: "2 sec ago"
    },
    {
        id: "DEV-014",
        name: "Filling Station Gateway",
        protocol: "OPC UA",
        line: "Line B",
        status: "warning",
        lastSeen: "34 sec ago"
    },
    {
        id: "DEV-032",
        name: "Cold Storage Meter",
        protocol: "MQTT",
        line: "Warehouse",
        status: "offline",
        lastSeen: "12 min ago"
    }
];
export const alarmRecords = [
    {
        id: "ALM-781",
        level: "critical",
        title: "Temperature over threshold",
        source: "Cold Storage Meter",
        time: "09:42",
        status: "active"
    },
    {
        id: "ALM-768",
        level: "major",
        title: "Gateway latency spike",
        source: "Filling Station Gateway",
        time: "09:31",
        status: "acked"
    },
    {
        id: "ALM-744",
        level: "minor",
        title: "Template drift detected",
        source: "Boiler PLC",
        time: "08:57",
        status: "active"
    }
];
export const parameterGroups = [
    {
        id: "safety",
        title: "Safety Limits",
        description: "Thresholds used by local control and alarm rules",
        items: [
            { key: "temp_high", label: "Temperature High", value: "85", unit: "C" },
            { key: "pressure_high", label: "Pressure High", value: "4.2", unit: "MPa" },
            { key: "retry_count", label: "Reconnect Retries", value: "5" }
        ]
    },
    {
        id: "sampling",
        title: "Sampling Strategy",
        description: "Telemetry frequency and aggregation configuration",
        items: [
            { key: "poll_interval", label: "Poll Interval", value: "500", unit: "ms" },
            { key: "batch_window", label: "Batch Window", value: "5", unit: "s" },
            { key: "upload_cycle", label: "Cloud Upload Cycle", value: "30", unit: "s" }
        ]
    }
];
