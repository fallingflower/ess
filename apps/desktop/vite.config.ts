import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  base: "./",
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
      "@shared/contracts": path.resolve(__dirname, "../../packages/contracts/src/index.ts"),
      "@shared/device-core": path.resolve(__dirname, "../../packages/device-core/src/index.ts"),
      "@shared/config-core": path.resolve(__dirname, "../../packages/config-core/src/index.ts"),
      "@shared/protocol-core": path.resolve(__dirname, "../../packages/protocol-core/src/index.ts"),
      "@shared/workspace-core": path.resolve(__dirname, "../../packages/workspace-core/src/index.ts"),
      "@shared/auth-core": path.resolve(__dirname, "../../packages/auth-core/src/index.ts"),
      "@shared/ai-core": path.resolve(__dirname, "../../packages/ai-core/src/index.ts"),
      "@shared/module-catalog": path.resolve(__dirname, "../../packages/module-catalog/src/index.ts"),
      "@shared/provider-registry": path.resolve(__dirname, "../../packages/provider-registry/src/index.ts"),
      "@shared/sdk": path.resolve(__dirname, "../../packages/sdk/src/index.ts"),
      "@shared/ui": path.resolve(__dirname, "../../packages/ui/src/index.tsx"),
      "@shared/ui-business": path.resolve(__dirname, "../../packages/ui-business/src/index.ts"),
      "@shared/hmi": path.resolve(__dirname, "../../packages/hmi/src/index.tsx"),
      "@module/localems": path.resolve(__dirname, "../../modules/localems/src/index.ts"),
      "@module/bms": path.resolve(__dirname, "../../modules/bms/src/index.ts"),
      "@module/pcs": path.resolve(__dirname, "../../modules/pcs/src/index.ts")
    }
  },
  server: {
    port: 5273,
    strictPort: true
  },
  build: {
    outDir: "dist-renderer",
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalized = id.replace(/\\/g, "/");

          if (normalized.includes("/node_modules/")) {
            if (
              normalized.includes("/antd") ||
              normalized.includes("@ant-design") ||
              normalized.includes("/rc-")
            ) {
              return "vendor-antd";
            }
          }

          if (normalized.includes("/packages/")) {
            return "shared-core";
          }

          if (normalized.includes("/modules/")) {
            return "device-modules";
          }
        }
      }
    }
  }
});
