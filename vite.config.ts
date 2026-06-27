import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
  ],
  // css: {
  //   preprocessorOptions: {
  //     scss: {
  //       additionalData: `@forward"/src/scss/global.scss";`,
  //     },
  //   }
  // },
  build: {
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          // creating a chunk to @open-ish deps. Reducing the vendor chunk size
          if (id.includes('gsap')) {
            return 'gsap';
          }
          if (id.includes('three/')) {
            return id.toString().split('three/')[1].split('/')[0].toString();
          }
          if (id.includes('three')) {
            return 'three';
          }
          if (id.includes('@splidejs')) {
            return '@splidejs';
          }
          // creating a chunk to react routes deps. Reducing the vendor chunk size
          
        },
      },
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
