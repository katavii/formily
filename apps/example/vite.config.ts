import path from 'path';
import { defineConfig } from 'vite';
import svgr from 'vite-plugin-svgr';

import react from '@vitejs/plugin-react';

const sdkRoot = path.resolve(__dirname, '../sdk');
const sdkLibEntry = path.resolve(sdkRoot, 'src/index.tsx');

/** 仅本地预览：@ykd/formily 始终指向 SDK 源码，支持 HMR */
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
      '@ykd/formily': sdkLibEntry,
      // SDK 源码使用 @/* → src/*，example 根目录下勿再用 @/ 以免冲突
      '@': path.resolve(sdkRoot, 'src'),
    },
  },

  server: {
    port: 3001,
    host: true,
    fs: {
      allow: [path.resolve(__dirname, '..'), sdkRoot],
    },
  },

  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'antd',
      '@ant-design/icons',
      '@ant-design/cssinjs',
      '@ant-design/pro-components',
      'react-dnd',
      'react-dnd-html5-backend',
      '@emotion/react',
      '@emotion/css',
      'zustand',
      'uuid',
    ],
  },
});
