import { z } from "zod";
export declare const healthResponseSchema: z.ZodObject<{
    status: z.ZodLiteral<"ok">;
    service: z.ZodString;
}, "strip", z.ZodTypeAny, {
    status: "ok";
    service: string;
}, {
    status: "ok";
    service: string;
}>;
export type HealthResponse = z.infer<typeof healthResponseSchema>;
export interface PlatformSummary {
    desktop: string;
    server: string;
    contracts: string;
    agent: string;
}
export interface DeviceRecord {
    id: string;
    name: string;
    protocol: string;
    line: string;
    status: "online" | "warning" | "offline";
    lastSeen: string;
}
export interface AlarmRecord {
    id: string;
    level: "critical" | "major" | "minor";
    title: string;
    source: string;
    time: string;
    status: "active" | "acked" | "closed";
}
export interface ParameterGroup {
    id: string;
    title: string;
    description: string;
    items: Array<{
        key: string;
        label: string;
        value: string;
        unit?: string;
    }>;
}
export type NavKey = "dashboard" | "devices" | "monitoring" | "parameters";
export declare const platformSummary: PlatformSummary;
export declare const navItems: Array<{
    key: NavKey;
    label: string;
    description: string;
}>;
export declare const statusCards: readonly [{
    readonly title: "Connected Sites";
    readonly value: "12";
    readonly description: "Managed plants and workshops connected to the platform";
}, {
    readonly title: "Managed Devices";
    readonly value: "286";
    readonly description: "PLC, gateways, meters and field devices tracked centrally";
}, {
    readonly title: "Open Alarms";
    readonly value: "08";
    readonly description: "Active issues requiring confirmation or remote intervention";
}, {
    readonly title: "Policy Coverage";
    readonly value: "94%";
    readonly description: "Devices synced with approved parameter templates";
}];
export declare const deviceRecords: DeviceRecord[];
export declare const alarmRecords: AlarmRecord[];
export declare const parameterGroups: ParameterGroup[];
