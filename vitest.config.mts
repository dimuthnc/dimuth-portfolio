import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  oxc: {
    jsx: {
      runtime: "automatic",
      development: true,
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: [path.resolve(import.meta.dirname, "src/test/setupTests.ts")],
    css: false,
  },
  resolve: {
    alias: [
      { find: /^@\//, replacement: path.resolve(import.meta.dirname, "src") + "/" },
      { find: "@", replacement: path.resolve(import.meta.dirname, "src") },
    ],
  },
});
