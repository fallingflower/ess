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
      "@shared/sdk": path.resolve(__dirname, "../../packages/sdk/src/index.ts"),
      "@shared/ui": path.resolve(__dirname, "../../packages/ui/src/index.tsx"),
      "@shared/hmi": path.resolve(__dirname, "../../packages/hmi/src/index.tsx")
    }
  },
  server: {
    port: 5273,
    strictPort: true
  },
  build: {
    outDir: "dist-renderer"
  }
});
