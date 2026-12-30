import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { resolve } from "path";
import AutoImport from "unplugin-auto-import/vite";
import Components from "unplugin-vue-components/vite";
import { VantResolver } from "@vant/auto-import-resolver";

// https://vitejs.dev/config/
export default defineConfig(({ command }) => {
  return {
    base: command === "build" ? "/lints1995.github.io/" : "/",
    esbuild: {
      pure: ["console.log"], // 删除 console.log
      drop: ["debugger"] // 删除 debugger
    },
    plugins: [
      vue(),
      AutoImport({
        resolvers: [VantResolver()]
      }),
      Components({
        resolvers: [VantResolver()]
      })
    ],
    resolve: {
      alias: {
        "@": resolve(__dirname, "src"),
        "@c": resolve(__dirname, "src/components"),
        "@img": resolve(__dirname, "src/images")
      },
      extensions: [".mjs", ".js", ".json", ".vue"]
    },
    build: {
      outDir: "docs",
      chunkSizeWarningLimit: 1024,
      rollupOptions: {
        output: {
          manualChunks: {
            vue: ["vue", "vue-router", "axios", "dayjs"],
            echarts: ["echarts/core", "echarts/charts"]
          }
        }
      }
    }
  };
});

