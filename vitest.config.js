import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  test: {
    environment: "happy-dom",
    setupFiles: ["src/test/setup.js"],
    globals: true,
    include: ["src/**/*.{spec,test}.{js,ts}"],
  },
  resolve: {
    alias: {
      src: path.resolve(__dirname, "src"),
      app: path.resolve(__dirname, "."),
      core: path.resolve(__dirname, "src/core"),
      shared: path.resolve(__dirname, "src/shared"),
      components: path.resolve(__dirname, "src/components"),
      layouts: path.resolve(__dirname, "src/layouts"),
      pages: path.resolve(__dirname, "src/pages"),
      assets: path.resolve(__dirname, "src/assets"),
      boot: path.resolve(__dirname, "src/boot"),
      stores: path.resolve(__dirname, "src/stores"),
    },
  },
});
