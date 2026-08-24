import { defineConfig } from 'vite';

// 红果短剧数据驾驶舱 Vite 配置
export default defineConfig({
  server: {
    host: '127.0.0.1',
    port: 5173,
    open: true
  },
  build: {
    outDir: 'dist',
    target: 'es2018',
    sourcemap: false,
    chunkSizeWarningLimit: 1500
  }
});
