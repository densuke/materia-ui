import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

// GitHub Pages のサブパス(/materia-ui/)で公開するときは PAGES_BASE で切り替える
const base = process.env.PAGES_BASE ?? '/'

function preloadFontsPlugin(): Plugin {
  return {
    name: 'preload-fonts',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        if (!ctx.bundle) return []
        return Object.keys(ctx.bundle)
          .filter((file) => /\.(woff2?|ttf)$/.test(file))
          .map((file) => ({
            tag: 'link',
            attrs: {
              rel: 'preload',
              as: 'font',
              type: file.endsWith('.woff2') ? 'font/woff2' : 'font/woff',
              href: `${base}${file}`,
              crossorigin: '',
            },
            injectTo: 'head-prepend' as const,
          }))
      },
    },
  }
}

export default defineConfig({
  base,
  plugins: [react(), preloadFontsPlugin()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        ja: resolve(__dirname, 'ja.html'),
        fonts: resolve(__dirname, 'fonts.html'),
      },
    },
  },
})
