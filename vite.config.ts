import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) {
            if (id.includes("/src/templates/")) return "templates";
            if (id.includes("/src/pages/")) return "pages";
            if (id.includes("/src/components/")) return "components";
            if (id.includes("/src/features/")) return "features";
            if (id.includes("/src/layouts/")) return "layouts";
            if (id.includes("/src/data/")) return "data";
            if (id.includes("/src/lib/")) return "lib";
            if (id.includes("/src/store/")) return "store";
            if (id.includes("/src/hooks/")) return "hooks";
            if (id.includes("/src/api/")) return "api";
            if (id.includes("/src/styles/")) return "styles";
          }

          if (id.includes("react-router-dom") || id.includes("react-router")) return "react-router";
          if (id.includes("framer-motion")) return "framer-motion";
          if (id.includes("recharts")) return "charts";
          if (id.includes("lucide-react")) return "icons";
          if (id.includes("zustand")) return "state";
          if (id.includes("@tanstack")) return "query";

          return undefined;
        },
      },
    },
  },
});
