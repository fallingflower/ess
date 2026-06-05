import cors from "@fastify/cors";
import Fastify from "fastify";
import {
  healthResponseSchema,
  platformSummary,
  siteRecords
} from "@shared/contracts";

const app = Fastify({
  logger: true
});

await app.register(cors, {
  origin: ["http://localhost:4173", "http://127.0.0.1:4173"]
});

app.get("/health", async () => {
  return healthResponseSchema.parse({
    status: "ok",
    service: "unified-hmi-server"
  });
});

app.get("/api/platform/summary", async () => {
  return platformSummary;
});

app.get("/api/portal/sites", async () => {
  return siteRecords;
});

const port = Number(process.env.PORT ?? 3000);

app.listen({ port, host: "0.0.0.0" }).catch((error) => {
  app.log.error(error);
  process.exit(1);
});
