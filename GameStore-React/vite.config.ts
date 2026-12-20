import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Any request starting with /api goes to the .NET backend.
      // "/api/games" becomes "http://localhost:5245/games"
      "/api": {
        target: "http://localhost:5245", // ← your backend's URL from launchSettings.json
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
});