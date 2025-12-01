import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import autoprefixer from "autoprefixer";
import postcssPxToRem from "postcss-pxtorem";
import { resolve } from "path";

const host = process.env.TAURI_DEV_HOST;

// 输出的静态资源存放地址
const BaseDir = {
  js: "static/js/",
  css: "static/css/",
  assets: "static/assets/"
};

// https://vite.dev/config/
export default defineConfig(() => ({
  plugins: [react()],

  resolve: {
    alias: {
      "@": resolve(__dirname, "src")
    }
  },

  // 基础路径配置
  base: "./",

  // 构建配置
  build: {
    // 输出目录
    outDir: "dist",
    // 静态资源目录
    assetsDir: BaseDir.assets,
    // 小于此阈值的导入或引用资源将内联为 base64 编码
    assetsInlineLimit: 10 * 1024, // 10kb
    // 代码分割配置
    rollupOptions: {
      output: {
        // JS 文件命名
        entryFileNames: `${BaseDir.js}[name].[hash].js`,
        chunkFileNames: `${BaseDir.js}[name].[hash].chunk.js`,
        // CSS 文件命名
        assetFileNames: assetInfo => {
          const info = assetInfo.name?.split(".") || [];
          const extType = info[info.length - 1];
          if (/\.(css)$/.test(assetInfo.name || "")) {
            return `${BaseDir.css}[name].[hash].${extType}`;
          }
          return `${BaseDir.assets}[name].[hash].${extType}`;
        },
        // 代码分割
        manualChunks: {
          // Tauri 相关
          tauri: ["@tauri-apps/api", "@tauri-apps/plugin-opener"],
          // 其他第三方库
          vendor: []
        }
      }
    },
    // 压缩配置 - 生产环境去掉 console
    minify: "terser",
    terserOptions: {
      compress: {
        // 生产环境去掉 console
        drop_console: true,
        // 去掉 debugger
        drop_debugger: true,
        // 去掉无用的代码
        pure_funcs: ["console.log", "console.info", "console.debug", "console.warn"]
      }
    }
  },

  // CSS 预处理器配置
  css: {
    preprocessorOptions: {
      less: {
        javascriptEnabled: true,
        // 全局变量文件
        additionalData: `@import "@/styles/variables.less";`
      }
    },
    // PostCSS 配置
    postcss: {
      plugins: [
        autoprefixer({
          overrideBrowserslist: ["Android 4.1", "iOS 7.1", "Chrome > 31", "ff > 31", "ie >= 8", "last 10 versions"],
          grid: true
        }),
        postcssPxToRem({
          // rem 基准值 (750px 设计稿对应 14px)
          rootValue: 14,
          // 允许转换的属性
          propList: ["*"],
          // 不转换的选择器
          selectorBlackList: [
            ".no-rem", // 添加 .no-rem 类名的元素不转换
            /^\.ant-/, // antd 组件不转换
            /^\.el-/ // element-ui 组件不转换
          ],
          // 不转换的文件
          exclude: /node_modules/i,
          // 小于等于1px的不转换
          minPixelValue: 1,
          // 媒体查询中的px也转换
          mediaQuery: false,
          // 转换后保留原px值
          replace: true,
          // 单位精度
          unitPrecision: 5
        })
      ]
    }
  },

  // 开发服务器配置
  server: {
    port: 1420,
    strictPort: true,
    host: host || false,
    hmr: host
      ? {
          protocol: "ws",
          host,
          port: 1421
        }
      : undefined,
    watch: {
      ignored: ["**/src-tauri/**"]
    },
    // 代理配置
    proxy: {
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: true,
        rewrite: path => path.replace(/^\/api/, "")
      }
    }
  },

  // 环境变量定义
  define: {
    __APP_VERSION__: JSON.stringify(process.env.npm_package_version),
    __BUILD_TIME__: JSON.stringify(new Date().toISOString())
  },

  // Vite options tailored for Tauri development
  clearScreen: false
}));
