import { defineConfig, loadEnv } from "vite";
import vue from "@vitejs/plugin-vue";
import path from "path";
export default defineConfig(({ mode }) => {
  let env = loadEnv(mode, process.cwd());
  return {
    plugins: [vue()],
    build: {
      target: "es2022", //目标 JavaScript 版本
      outDir: "dist", // 指定输出路径
      assetsDir: "assets", // 指定生成静态资源的存放路径
      minify: "esbuild", // 混淆器，terser构建后文件体积更小
      terserOptions: {
        // terser 压缩选项配置
        compress: {
          drop_console: true, // 删除生产环境中的 console 语句
          drop_debugger: true, // 删除生产环境中的 debugger 语句
        },
      },
      sourcemap: false, // 禁用 Source Map
      rollupOptions: {
        output: {
          // 设置 Chunk 文件的输出命名规则
          chunkFileNames: "assets/js/[name]-[hash].js",
          // 设置入口文件的输出命名规则
          entryFileNames: "assets/js/[name]-[hash].js",
          // 设置静态资源文件的输出命名规则
          assetFileNames: "assets/[ext]/[name]-[hash].[ext]",
          // 手动拆分代码块，将特定模块分配到不同的 Chunk
          manualChunks: {
            vue: ["vue", "vue-router"], // 将 "vue" 和 "vue-router" 模块分配到名为 "vue" 的 Chunk
            lodash: ["lodash"], // 将 "lodash" 模块分配到名为 "lodash" 的 Chunk
            ElementPlus: ["element-plus"], // 将 "element-plus" 模块分配到名为 "ElementPlus" 的 Chunk
          },
        },
      },
    },
    resolve: {
      alias: {
        "@": path.resolve("./src"), // 相对路径别名配置，使用 @ 代替 src
      },
    },
    server: {
      proxy: {
        [env.VITE_BASE_API]: {
          target: env.VITE_API_URL,
          changeOrigin: true,
          rewrite: path => path,
          // path.replace(new RegExp(`^${env.VITE_BASE_API}`), ""),
        },
      },
    },
  };
});
