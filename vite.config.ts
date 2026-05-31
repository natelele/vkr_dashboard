import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import legacy from "@vitejs/plugin-legacy";

export default defineConfig({
  plugins: [
    react(),
    legacy({
      modernPolyfills: true,
      targets: ["defaults", "ios >= 12", "android >= 8", "not IE 11"],
    }),
  ],
  build: {
    cssTarget: "safari12",
    rollupOptions: {
      output: {
        manualChunks: {
          charts: ["recharts"],
        },
      },
    },
  },
});
