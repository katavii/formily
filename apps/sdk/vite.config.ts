import path from 'path';
import { defineConfig } from 'vite';
import svgr from 'vite-plugin-svgr';

import react from '@vitejs/plugin-react';

/**
 * @vitejs/plugin-legacy 不支持 library 模式，SDK 打包不能启用 legacy。
 * 宿主应用（如 apps/example）在应用构建中配置 legacy 即可完成降级与 polyfill。
 */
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
  ],

  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },

  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'esbuild',
    cssMinify: 'lightningcss',
    reportCompressedSize: false,

    lib: {
      entry: path.resolve(__dirname, 'src/index.tsx'),
      name: 'YFormily',
      formats: ['es', 'cjs'],
      fileName: (format) => (format === 'es' ? 'index.js' : 'index.cjs'),
    },

    rollupOptions: {
      // react / react-dom 由宿主提供；react/jsx-runtime 打入包内，避免宿主在旧构建链
      // （如未正确解析 package exports 的 Webpack 4）下出现 Cannot find module 'react/jsx-runtime'
      external: ['react', 'react-dom'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
        },
      },
    },
  },

  css: {
    transformer: 'lightningcss',
    lightningcss: {
      targets: {
        chrome: 107,
        edge: 107,
        firefox: 104,
        safari: (16 << 16) | (0 << 8),
      },
    },
  },
});
