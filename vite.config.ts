import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
import { defineConfig } from "vitest/config";

export default defineConfig({
  base: "/KoineCards/",
  plugins: [
    react(),
    VitePWA({
      registerType: "prompt",
      includeAssets: ["favicon.svg"],
      manifest: {
        name: "Koine Cards",
        short_name: "Koine Cards",
        description: "Embodied Koine Greek for daily life.",
        start_url: "/KoineCards/",
        scope: "/KoineCards/",
        display: "standalone",
        orientation: "portrait-primary",
        background_color: "#17120e",
        theme_color: "#2f2219",
        icons: [
          {
            src: "favicon.svg",
            sizes: "any",
            type: "image/svg+xml",
            purpose: "any maskable"
          }
        ]
      },
      workbox: {
        cleanupOutdatedCaches: true,
        navigateFallback: "index.html",
        globPatterns: ["**/*.{js,css,html,json,svg,webp,woff2}"]
      }
    })
  ],
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"]
  }
});
