import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
  root: resolve(__dirname),
  build: {
    outDir:
      mode === "static"
        ? resolve(__dirname, "dist")
        : resolve(__dirname, "../src/main/resources/static"),
    emptyOutDir: true,
  },
}));
