// Builds one self-contained HTML preview of the current app (no /public binaries,
// no network calls). Output goes outside the repo. Usage: node scripts/preview/build.mjs
import { createRequire } from 'node:module'
import { writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const repo = resolve(here, '..', '..')
const esbuildRoot = process.env.ESBUILD_ROOT || '/workspace/agent/tools/esbuild/package.json'
const esbuild = createRequire(esbuildRoot)('esbuild')
const outDir = process.env.PREVIEW_OUT_DIR || '/workspace/agent/medquest-az-work/preview'
const outFile = join(outDir, 'index.html')

// Refuse any binary asset from /public: the preview ships code only.
const blockBinaries = {
  name: 'block-binaries',
  setup(build) {
    build.onResolve({ filter: /\.(glb|gltf|bin|png|jpe?g|webp|ktx2|hdr|mp4|mp3)$/i }, args => {
      return { errors: [{ text: 'Binary asset not allowed in preview: ' + args.path }] }
    })
  },
}

const result = await esbuild.build({
  absWorkingDir: repo,
  entryPoints: [join(here, 'entry.jsx')],
  bundle: true,
  minify: true,
  format: 'iife',
  target: 'es2020',
  jsx: 'automatic',
  write: false,
  outdir: join(outDir, '_build'),
  legalComments: 'none',
  define: { 'process.env.NODE_ENV': '"production"' },
  alias: {
    'next/dynamic': join(here, 'shims', 'next-dynamic.jsx'),
    'next/server': join(here, 'shims', 'next-server.js'),
  },
  loader: { '.js': 'jsx', '.css': 'css' },
  plugins: [blockBinaries],
})

const js = result.outputFiles.find(f => f.path.endsWith('.js')).text
const css = result.outputFiles.filter(f => f.path.endsWith('.css')).map(f => f.text).join('\n')
if (/https?:\/\/(?!www\.w3\.org|reactjs\.org|react\.dev|threejs\.org|github\.com\/mrdoob)/.test(js + css)) {
  // Literal URLs in library code are fine if never fetched; the run-time check is the gate.
  console.warn('note: literal URLs present in bundle (not fetched in preview)')
}
const title = 'MedSim Quest - private preview'
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<title>${title}</title>
<style>${css}</style>
</head>
<body>
<div id="root"></div>
<script>${js.replace(/<\/script/gi, '<\\/script')}</script>
</body>
</html>
`
mkdirSync(outDir, { recursive: true })
writeFileSync(outFile, html)
console.log('wrote', outFile, (html.length / 1024).toFixed(0) + ' KB')
