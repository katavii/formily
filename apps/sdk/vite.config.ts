import fs from 'node:fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import svgr from 'vite-plugin-svgr';

import react from '@vitejs/plugin-react';

/**
 * Webpack 5（importExportsPresence）会解析 `import * as f from 'react'` 后对
 * `f.useInsertionEffect` 与 `f["useInsertionEffect"]` 的依赖，在 React 17 下仍报缺失导出。
 * 改为 `f["use"+"Insertion"+"Effect"]` 等非常量键，使静态分析无法绑定到命名导出；运行时等价。
 */
function react17UseInsertionEffectWebpackCompat(): Plugin {
  return {
    name: 'react17-useInsertionEffect-webpack-compat',
    writeBundle(options, bundle) {
      const root = options.dir
        ? path.resolve(options.dir)
        : path.dirname(path.resolve(options.file ?? 'dist'));
      for (const fileName of Object.keys(bundle)) {
        if (!fileName.endsWith('.js') && !fileName.endsWith('.cjs')) continue;
        const abs = path.join(root, fileName);
        let code: string;
        try {
          code = fs.readFileSync(abs, 'utf8');
        } catch {
          continue;
        }
        if (!code.includes('useInsertionEffect')) continue;
        let next = code.replace(/\[(['"])useInsertionEffect\1\]/g, '["use"+"Insertion"+"Effect"]');
        next = next.replace(
          /([a-zA-Z_$][\w$]*)\.useInsertionEffect\b/g,
          '$1["use"+"Insertion"+"Effect"]'
        );
        if (next !== code) fs.writeFileSync(abs, next);
      }
    },
  };
}

/**
 * @vitejs/plugin-legacy 不支持 library 模式，SDK 打包不能启用 legacy。
 * 宿主应用（如 apps/example）在应用构建中配置 legacy 即可完成降级与 polyfill。
 */
export default defineConfig({
  plugins: [
    react({
      jsxImportSource: '@emotion/react',
    }),
    react17UseInsertionEffectWebpackCompat(),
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
