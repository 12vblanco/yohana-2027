import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const kebab = (s: string) => s.replace(/([a-z])([A-Z0-9])/g, '$1-$2').replace(/([0-9])([A-Z])/g, '$1$2').toLowerCase()

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // build date: the prerendered HTML and the first client render use it for date-based text
  // (scripts/prerender.mjs pins BUILD_TIME so the client and server builds agree)
  define: { __BUILD_TIME__: JSON.stringify(Number(process.env.BUILD_TIME) || Date.now()) },
  css: {
    modules: {
      // readable class names: Hero.module.css .brand -> "hero__brand"
      generateScopedName: (local, file) => `${kebab(path.basename(file).replace(/\.module\.css.*$/, ''))}__${kebab(local)}`,
    },
  },
})
