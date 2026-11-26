import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const BASE = '/sai2-office/'

// Vite rewrites public asset URLs referenced in HTML/CSS when `base` is set,
// but string literals in TS/TSX are runtime values and are left untouched.
// Prefix those literal public asset paths so they resolve under the Pages subpath.
function prefixRuntimeAssets() {
  return {
    name: 'prefix-runtime-assets',
    apply: 'build' as const,
    enforce: 'pre' as const,
    transform(code: string, id: string) {
      if (!/\.(tsx?|jsx?)$/.test(id) || id.includes('node_modules')) return null
      // srcSet values hold several space-separated URLs inside one string.
      const srcSetPattern = /(\bsrcSet=["'])([^"']+)(["'])/g
      let out = code.replace(srcSetPattern, (_match, attr: string, value: string, end: string) => {
        const updated = value.replace(
          /(\/(?:images|brands|catalogues|fonts)\/[A-Za-z0-9._-]+)/g,
          (path) => `${BASE}${path.slice(1)}`,
        )
        return `${attr}${updated}${end}`
      })

      const stringPattern = /(['"])(\/(?:images|brands|catalogues|fonts)\/[A-Za-z0-9._-]+)\1/g
      out = out.replace(stringPattern, (_match, quote: string, path: string) => {
        return `${quote}${BASE}${path.slice(1)}${quote}`
      })
      return out === code ? null : out
    },
  }
}

export default defineConfig({
  base: BASE,
  plugins: [react(), prefixRuntimeAssets()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
  },
})
