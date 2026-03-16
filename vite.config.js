import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    host: true, // 关键：允许外部 IP 访问
    port: 5173  // 确认端口号，默认通常是 5173
  }
})
