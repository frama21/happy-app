import { resolve } from "path"
import { defineConfig, externalizeDepsPlugin } from "electron-vite"
import vue from "@vitejs/plugin-vue"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin()],
    build: {
      rollupOptions: {
        // Entry point untuk proses utama (backend) Electron.
        input: { index: resolve(__dirname, "electron/main.js") }
      }
    }
  },
  preload: {
    plugins: [externalizeDepsPlugin()],
    build: {
      rollupOptions: {
        // Entry point untuk preload script.
        input: { index: resolve(__dirname, "electron/preload.js") }
      }
    }
  },
  renderer: {
    // Tetap pakai struktur lama: index.html + /src di root, jadi
    // proyek ini masih bisa di-maintain & dijalankan lewat browser (vite).
    root: resolve(__dirname, "."),
    resolve: {
      alias: {
        "@": resolve(__dirname, "src")
      }
    },
    plugins: [vue(), tailwindcss()],
    build: {
      // Electron memakai Chromium modern, jadi target "esnext" + minify
      // membuat bundle renderer jauh lebih kecil (tanpa transpile berlebih).
      minify: "esbuild",
      target: "esnext",
      sourcemap: false,
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        input: { index: resolve(__dirname, "index.html") }
      }
    }
  }
})
