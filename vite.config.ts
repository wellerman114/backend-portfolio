import { catalog, categories } from './src/catalog.ts'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [{ name: 'motion', test: /node_modules[\\/](?:framer-motion|motion-dom|motion-utils)[\\/]/ }],
        },
      },
    },
  },
  plugins: [
    react(),
    {
      name: 'static-route-entries',
      enforce: 'post',
      generateBundle(_, bundle) {
        const entry = bundle['index.html']
        if (entry?.type !== 'asset') return
        const routes = ['engineering', 'projects', ...categories.map(group => 'projects/' + group),
          ...catalog.flatMap(p => [p.href.slice(1), 'projects/' + p.slug])]
        for (const path of routes) {
          this.emitFile({ type: 'asset', fileName: path + '/index.html', source: entry.source })
        }
      },
    },
  ],
})
