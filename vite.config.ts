import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative asset paths so the same `dist/` works on Netlify, GitHub Pages, and a local preview.
export default defineConfig({
  plugins: [react()],
  base: "./",
  server: { host: "0.0.0.0", port: 5173, strictPort: true },
  preview: { host: "0.0.0.0", port: 5173, strictPort: true },
  build: { sourcemap: false },
});
