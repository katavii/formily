import path from 'path';
import { defineConfig } from 'vite';
import svgr from 'vite-plugin-svgr';

import legacy from '@vitejs/plugin-legacy';
import react from '@vitejs/plugin-react';

const isProduction = process.env.NODE_ENV === 'production';

export default defineConfig({
  plugins: [
    react({
      jsxImportSource: '@emotion/react',
    }),
    svgr({
      svgrOptions: {
        replaceAttrValues: { '#2563eb': 'currentColor' },
      },
    }),
    legacy({
      targets: ['> 0.3%', 'last 2 versions', 'Firefox ESR', 'not dead'],
      modernPolyfills: true,
      renderLegacyChunks: true,
      additionalLegacyPolyfills: ['regenerator-runtime/runtime'],
    }),
  ],

  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },

  server: {
    port: 3000,
    host: true,
    warmup: {
      clientFiles: ['./src/main.tsx', './src/App.tsx', './src/components/FormBuilder/index.tsx'],
    },
  },

  build: {
    outDir: 'dist',

    // 生产环境生成独立 sourcemap 文件，方便错误追踪，不影响包体积
    sourcemap: false,

    // 使用 esbuild 压缩（默认），速度比 terser 快 20-40x
    minify: 'esbuild',

    // 使用 lightningcss 压缩 CSS，比 esbuild CSS 压缩更快更准确
    cssMinify: 'lightningcss',

    // 小于 4KB 的静态资源内联为 base64，减少 HTTP 请求
    assetsInlineLimit: 4 * 1024,

    // 关闭 gzip 压缩体积报告，加快大型项目构建速度
    reportCompressedSize: false,

    rollupOptions: {
      output: {
        // 为 chunk 文件名加入内容 hash，实现长效缓存
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',

        // 小于 10KB 的零散 chunk 合并，减少 HTTP 请求数
        experimentalMinChunkSize: 10 * 1024,
      },
    },
  },

  optimizeDeps: {
    esbuildOptions: {
      sourcemap: true,
    },
    include: [
      'react',
      'react-dom',
      'antd',
      '@ant-design/icons',
      '@ant-design/cssinjs',
      '@ant-design/pro-components',
      'react-dnd',
      'react-dnd-html5-backend',
      'zustand',
      '@emotion/css',
      '@emotion/react',
      'uuid',
    ],
  },

  // 生产环境移除 console / debugger（顶层 esbuild 配置）
  esbuild: isProduction
    ? {
        drop: ['console', 'debugger'],
        pure: [
          'console.log',
          'console.info',
          'console.warn',
          'console.error',
          'console.debug',
          'console.trace',
        ],
      }
    : {},

  css: {
    devSourcemap: true,
    // 使用 lightningcss 处理 CSS（更快，支持现代 CSS 特性）
    transformer: 'lightningcss',
    lightningcss: {
      // 对齐 build.target，确保 CSS 兼容性一致
      targets: {
        chrome: 107,
        edge: 107,
        firefox: 104,
        safari: (16 << 16) | (0 << 8),
      },
    },
  },
});
