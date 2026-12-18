import voleApp from "@aics/vole-app/package.json";
import voleCore from "@aics/vole-core/package.json";
import react from "@vitejs/plugin-react";
import { resolve } from "path";
import { type ConfigEnv, defineConfig, type UserConfig } from "vite";
import svgr from "vite-plugin-svgr";

// Add version number and build timestamp to the environment variables
const DEFAULT_ENV = {
  ...process.env,
  VITE_VOLEAPP_VERSION: JSON.stringify(voleApp.version),
  VITE_VOLECORE_VERSION: JSON.stringify(voleCore.version),
  VITE_BUILD_TIME_UTC: JSON.stringify(Date.now().toString()),
};

process.env = DEFAULT_ENV;

const DEFAULT_CONFIG: UserConfig = {
  base: process.env.basename ?? "./",
  build: {
    rolldownOptions: {
      input: {
        main: resolve(__dirname, "./index.html"),
        404: resolve(__dirname, "./404.html"),
      },
      output: {
        dir: resolve(__dirname, "./imageviewer"),
      },
    },
  },
  css: {
    modules: {
      localsConvention: "camelCase",
    },
  },
  server: {
    port: 9020,
    fs: {
      allow: ["../.."],
    },
  },
  optimizeDeps: {
    // geotiff is only imported indirectly in vole-core workers, so vite will
    // exclude it unless it's explicitly included here.
    include: ["@aics/vole-core > geotiff"],
  },
  define: {
    // Expose the version number directly as a global constant for the
    // packages/app/src, which cannot use the `import.meta.env` syntax.
    VITE_VOLEAPP_VERSION: process.env.VITE_VOLEAPP_VERSION,
  },
  plugins: [
    svgr({
      // Because Vol-E is also built as a standalone library without vite, we cannot
      // use the default SVGR `.svg?rect` import syntax in source code. This
      // tells vite to treat all `.svg` files as React components.
      include: "**/*.svg",
    }),
    react(),
  ],
};

const DEV_CONFIG = {
  resolve: {
    // In dev mode, add a custom condition that switches imports from packges
    // in this repo to their source files, enabling hot-reloading.
    // This condition has a deliberately specific name to avoid client packages
    // triggering it and attempting to import source files from published
    // Vol-E packages, where source files are not included.
    conditions: ["@aics/vole-development"],
  },
};

const buildConfig = ({ mode }: ConfigEnv): UserConfig => {
  if (mode === "development") {
    return defineConfig({ ...DEFAULT_CONFIG, ...DEV_CONFIG });
  } else {
    return defineConfig(DEFAULT_CONFIG);
  }
};

export default buildConfig;
