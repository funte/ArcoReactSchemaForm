import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// 参考 https://vitejs.dev/config/.
export default defineConfig({
  resolve: {
    alias: [{ find: '@', replacement: '/src' }],
  },
  plugins: [
    react(),
  ],
  css: {
    preprocessorOptions: {
      less: {
        javascriptEnabled: true,
      },
    },
  },
});
