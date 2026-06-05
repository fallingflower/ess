import net from "node:net";
import os from "node:os";
import tls from "node:tls";
import type { DeviceTypeId, TransportType } from "@shared/contracts";

export type LiveSocket = net.Socket | tls.TLSSocket;

export function normalizeTransport(protocol: string, type: DeviceTypeId): TransportType {
  const value = protocol.trim().toLowerCase();

  if (value.includes("https") || value.includes("tls")) {
    return "https";
  }

  if (value.includes("modbus")) {
    return "modbus-tcp";
  }

  if (type === "localems") {
    return "https";
  }

  if (type === "pcs") {
    return "modbus-tcp";
  }

  return "tcp";
}

export function getDefaultPort(type: DeviceTypeId, transport?: TransportType) {
  if (transport === "https" || type === "localems") return 443;
  return 502;
}

function ipv4ToInt(ip: string) {
  return ip.split(".").reduce((total, part) => (total << 8) + Number(part), 0) >>> 0;
}

function intToIpv4(value: number) {
  return [
    (value >>> 24) & 255,
    (value >>> 16) & 255,
    (value >>> 8) & 255,
    value & 255
  ].join(".");
}

export function getDefaultDiscoveryRange() {
  const interfaces = os.networkInterfaces();

  for (const records of Object.values(interfaces)) {
    for (const record of records ?? []) {
      if (record.family !== "IPv4" || record.internal) continue;
      const prefix = record.cidr?.split("/")[1] ?? "24";
      if (prefix !== "24") {
        const [a, b, c] = record.address.split(".");
        return `${a}.${b}.${c}.0/24`;
      }

      const [a, b, c] = record.address.split(".");
      return `${a}.${b}.${c}.0/24`;
    }
  }

  return "192.168.1.0/24";
}

export function expandCidr(range: string) {
  const [baseIp, prefixText] = range.split("/");
  const prefix = Number(prefixText ?? "24");

  if (!baseIp || Number.isNaN(prefix) || prefix < 1 || prefix > 30) {
    throw new Error("Unsupported scan range");
  }

  const baseInt = ipv4ToInt(baseIp);
  const mask = (0xffffffff << (32 - prefix)) >>> 0;
  const network = baseInt & mask;
  const broadcast = network + (2 ** (32 - prefix) - 1);
  const hosts: string[] = [];

  for (let current = network + 1; current < broadcast; current += 1) {
    hosts.push(intToIpv4(current >>> 0));
  }

  return hosts;
}

export async function openTransportSocket(input: {
  host: string;
  port: number;
  transport: TransportType;
  timeoutMs: number;
  allowSelfSigned?: boolean;
}) {
  const { host, port, transport, timeoutMs, allowSelfSigned = true } = input;

  return await new Promise<LiveSocket>((resolve, reject) => {
    let settled = false;

    const finish = (callback: () => void) => {
      if (settled) return;
      settled = true;
      callback();
    };

    const socket =
      transport === "https"
        ? tls.connect({
            host,
            port,
            servername: host,
            rejectUnauthorized: !allowSelfSigned
          })
        : net.connect({
            host,
            port
          });

    socket.setTimeout(timeoutMs);
    socket.setKeepAlive(true, 15_000);

    const handleError = (error: Error) => {
      finish(() => {
        socket.destroy();
        reject(error);
      });
    };

    socket.once("timeout", () => handleError(new Error("Connection timeout")));
    socket.once("error", handleError);

    const successEvent = transport === "https" ? "secureConnect" : "connect";
    socket.once(successEvent, () => {
      finish(() => {
        socket.removeListener("error", handleError);
        socket.setTimeout(0);
        resolve(socket);
      });
    });
  });
}
