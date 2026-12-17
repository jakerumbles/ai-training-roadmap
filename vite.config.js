import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// Builds one self-contained dist/index.html you can double-click.
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  base: "./",
});
