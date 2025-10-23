import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    'process.env': {},
  },
  resolve: {
    alias: {
      "@": "/src",
      "@styles": "/src/assets/styles",
      "@images": "/src/assets/images",
      "@components": "/src/components",
      "@utils": "/src/utils",
      "@config": "/src/config",
      "@services": "/src/services",
      "@hooks": "/src/hooks",
      "@types": "/src/types",
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@import "@styles/flex.scss";`
      }
    }
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: false,
    open: true,
    hmr: true
  }
})
