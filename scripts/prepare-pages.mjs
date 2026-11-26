import { copyFileSync, writeFileSync } from 'node:fs'

// GitHub Pages serves 404.html for unknown paths. Copying the SPA entry there
// lets React Router handle deep links to every page of the site.
copyFileSync('dist/index.html', 'dist/404.html')

// Prevent Jekyll from processing (and stripping) build output files.
writeFileSync('dist/.nojekyll', '')
