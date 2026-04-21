import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import "dotenv/config"; // Add this at the very top

export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
  resolve: {
    tsconfigPaths: true,
    dedupe: ["react", "react-dom", "@assistant-ui/react"],
  },
  optimizeDeps: {
    include: ["remark-gfm"],
  },
});
