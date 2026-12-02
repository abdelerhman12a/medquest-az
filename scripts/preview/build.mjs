// Builds one self-contained HTML preview of the current app (no /public binaries,
// no network calls). Usage: node scripts/preview/build.mjs
// The output goes to the published path the host viewer reads. The build fails if
// any text is smaller than 12px or if a /public binary is referenced.
import { createRequire } from 'node:module'
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { fontSizeViolations } from './fontfloor.js'

const here = dirname(fileURLToPath(import.meta.url))
const repo = resolve(here, '..', '..')
const esbuildRoot = process.env.ESBUILD_ROOT || '/workspace/agent/tools/esbuild/package.json'
const esbuild = createRequire(esbuildRoot)('esbuild')
const outFile = process.env.PREVIEW_OUT_FILE || '/workspace/agent/medquest-az-work/published/medquest-preview.html'
const outDir = dirname(outFile)

// Refuse any binary asset from /public: the preview ships code only.
const blockBinaries = {
  name: 'block-binaries',
  setup(build) {
    build.onResolve({ filter: /\.(glb|gltf|bin|png|jpe?g|webp|ktx2|hdr|mp4|mp3)$/i }, args => {
      return { errors: [{ text: 'Binary asset not allowed in preview: ' + args.path }] }
    })
    // The classic 3D exam room loads /public models. The preview shows the flat view instead.
    build.onResolve({ filter: /(^|[\/\\])ExamRoom(\.jsx?)?$/ }, () => ({ path: join(here, 'shims', 'no-3d-room.jsx') }))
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

const bundleText = js + '\n' + css
const fontBad = fontSizeViolations(bundleText)
if (fontBad.length) throw new Error('font sizes below 12px: ' + [...new Set(fontBad)].join(', '))
const binRef = bundleText.match(/\/(trial|candidate7)\/|\.glb\b|patient_refined/)
if (binRef) throw new Error('reference to a /public binary in the bundle: ' + binRef[0])

const title = 'MedSim Quest - private preview'
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<meta name="hyv-type" content="tool"><meta name="hyv-layout" content="document"><meta name="hyv-look" content="own">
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
