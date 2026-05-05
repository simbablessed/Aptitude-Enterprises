import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tanstackStart from "@tanstack/react-start/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import cloudflare from "@cloudflare/vite-plugin";

export default defineConfig({
  plugins: [
    react(),
    tanstackStart(),
    tsconfigPaths(),
    ...(process.env.CF || process.env.NODE_ENV === "production" ? [cloudflare()] : []),
  ],
});
