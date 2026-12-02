// Builds one self-contained HTML preview of the current app (no /public binaries,
// no network calls). Usage: node scripts/preview/build.mjs
// The output goes to the published path the host viewer reads. The build fails if
// any text is smaller than 12px or if a /public binary is referenced.
import { createRequire } from 'node:module'
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { fontSizeViolations } from './fontfloor.js'

const here = dirname(fileURLToPath(import.meta.url))
const repo = resolve(here, '..', '..')
const esbuildRoot = process.env.ESBUILD_ROOT || '/workspace/agent/tools/esbuild/package.json'
const esbuild = createRequire(esbuildRoot)('esbuild')
const outFile = process.env.PREVIEW_OUT_FILE || '/workspace/agent/medquest-az-work/published/medquest-preview.html'
const outDir = dirname(outFile)
// Set by build-mixamo.mjs only: GLB files to inline as the optional characters (male and female).
// Empty by default.
const mixamoGlbs = { male: process.env.MIXAMO_MALE || '', female: process.env.MIXAMO_FEMALE || '' }
const mixamoOn = Boolean(mixamoGlbs.male || mixamoGlbs.female)

// Refuse any binary asset from /public: the preview ships code only.
const blockBinaries = {
  name: 'block-binaries',
  setup(build) {
    build.onResolve({ filter: /\.(glb|gltf|bin|png|jpe?g|webp|ktx2|hdr|mp4|mp3)$/i }, args => {
      return { errors: [{ text: 'Binary asset not allowed in preview: ' + args.path }] }
    })
    // The optional character is off here (no URL, so no request). The Mixamo build inlines its file.
    build.onLoad({ filter: /body[\/\\]characterSource\.js$/ }, () => {
      const enc = file => (file ? readFileSync(file).toString('base64') : null)
      const map = {
        male: { url: null, base64: enc(mixamoGlbs.male) },
        female: { url: null, base64: enc(mixamoGlbs.female) },
      }
      return { contents: `export const CHARACTER_SOURCES = ${JSON.stringify(map)}\n`, loader: 'js' }
    })
    // The Mixamo build does not need the meshopt decoder (its GLBs are not meshopt-compressed). The real
    // decoder compiles WebAssembly on import, which a page policy can block, so the preview uses a stand-in.
    if (mixamoOn) {
      build.onResolve({ filter: /meshopt_decoder(\.module)?\.js$/ }, () => ({ path: join(here, 'shims', 'no-meshopt.js') }))
    }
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
  define: { 'process.env.NODE_ENV': '"production"', __PREVIEW_BODY_NOTE__: JSON.stringify(mixamoOn ? 'Private preview of the current build. The 3D body uses optional Mixamo characters (male and female) with the procedural body as the fallback. The flat figure is one tap away. The classic 3D exam room is not in this preview. Educational simulation only, not clinical decision support.' : 'Private preview of the current build. The 3D body is drawn from shapes in code and falls back to the flat figure if 3D is unavailable. The classic 3D exam room is not in this preview. Educational simulation only, not clinical decision support.') },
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
const binRef = bundleText.match(mixamoOn ? /\/(trial|candidate7)\/|patient_refined|\/mixamo\// : /\/(trial|candidate7)\/|\.glb\b|patient_refined/)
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
