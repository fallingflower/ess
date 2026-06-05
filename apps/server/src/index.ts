import cors from "@fastify/cors";
import Fastify from "fastify";
import {
  healthResponseSchema,
  platformSummary,
  siteRecords
} from "@shared/contracts";
import { deviceModuleCatalog } from "@shared/module-catalog";

const app = Fastify({
  logger: true
});

await app.register(cors, {
  origin: ["http://localhost:4173", "http://127.0.0.1:4173"]
});

const serverModules = deviceModuleCatalog.getServerContributions();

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

app.get("/api/modules", async () => {
  return deviceModuleCatalog.listModules().map((module) => ({
    id: module.manifest.meta.id,
    title: module.manifest.meta.title,
    status: module.manifest.meta.status,
    platforms: module.manifest.supportedPlatforms,
    pages: module.manifest.pages.map((page) => page.key),
    services: module.services.map((service) => service.key),
    workflows: module.workflows.map((workflow) => workflow.key)
  }));
});

app.get("/api/modules/:moduleId", async (request, reply) => {
  const params = request.params as { moduleId: "localems" | "bms" | "pcs" };
  const module = deviceModuleCatalog.getModule(params.moduleId);

  if (!module) {
    reply.code(404);
    return { message: "Module not found" };
  }

  return {
    manifest: module.manifest,
    models: module.models,
    services: module.services,
    stores: module.stores,
    workflows: module.workflows,
    runtime: module.runtime ?? null
  };
});

for (const { manifest, contribution } of serverModules) {
  app.get(`${contribution.basePath}/manifest`, async () => {
    const module = deviceModuleCatalog.getModule(manifest.meta.id);
    return {
      manifest,
      routes: contribution.routes,
      runtime: module?.runtime?.serverSnapshot ?? null
    };
  });

  for (const route of contribution.routes) {
    const fullPath = `${contribution.basePath}${route.path}`;
    const handler = async () => ({
      module: manifest.meta.id,
      route: route.key,
      method: route.method,
      permission: route.permission,
      status: "ready",
      runtime: deviceModuleCatalog.getModule(manifest.meta.id)?.runtime?.serverSnapshot ?? null
    });

    if (route.method === "GET") {
      app.get(fullPath, handler);
      continue;
    }

    if (route.method === "POST") {
      app.post(fullPath, handler);
      continue;
    }

    if (route.method === "PUT") {
      app.put(fullPath, handler);
      continue;
    }

    app.delete(fullPath, handler);
  }
}

const port = Number(process.env.PORT ?? 3000);

app.listen({ port, host: "0.0.0.0" }).catch((error) => {
  app.log.error(error);
  process.exit(1);
});
