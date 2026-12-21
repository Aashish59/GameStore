import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
  server: {
    proxy: {
      // Any request starting with /api goes to the .NET backend.
      // "/api/games" becomes "http://localhost:5245/games"
      "/api": {
        target: "http://localhost:5099", // ← your backend's URL from launchSettings.json
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
});