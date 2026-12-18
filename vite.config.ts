import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Source lives in `src/`. The production build is written to `dist/` and also
// copied to the repository root so GitHub Pages can serve this user site from
// the default branch.
export default defineConfig({
  root: "src",
  publicDir: "../public",
  plugins: [react()],
  base: "./",
  server: { host: "0.0.0.0", port: 5173, strictPort: true },
  preview: { host: "0.0.0.0", port: 5173, strictPort: true },
  build: { sourcemap: false, outDir: "../dist", emptyOutDir: true },
});
