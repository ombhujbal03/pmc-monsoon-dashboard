import { copyFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  nitro: false,
  vite: {
    base: "/pmc-monsoon-dashboard/",
    server: {
      proxy: {
        "/api": {
          target: "http://127.0.0.1:3001",
          changeOrigin: true,
          secure: false,
        },
      },
    },
    environments: {
      client: {
        build: {
          outDir: "dist",
        },
      },
      ssr: {
        build: {
          outDir: "dist-ssr",
        },
      },
    },
  },
  tanstackStart: {
    server: { entry: "server" },
    spa: {
      enabled: true,
      prerender: {
        outputPath: "/index",
        onSuccess: () => {
          copyFileSync(
            resolve(process.cwd(), "dist/index.html"),
            resolve(process.cwd(), "dist/404.html"),
          );
        },
      },
    },
  },
});
