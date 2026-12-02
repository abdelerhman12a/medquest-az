// Private Mixamo preview: the same single-file build as build.mjs, with the two git-ignored character
// files (public/mixamo/male.glb and female.glb) inlined as base64. The output is for the member only.
// Never publish it to gh-pages or commit it: the characters are under the Mixamo terms (ASSET-LICENSES.md).
// Usage: node scripts/preview/build-mixamo.mjs
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { existsSync } from 'node:fs'

const here = dirname(fileURLToPath(import.meta.url))
const repo = resolve(here, '..', '..')
const male = process.env.MIXAMO_MALE || resolve(repo, 'public', 'mixamo', 'male.glb')
const female = process.env.MIXAMO_FEMALE || resolve(repo, 'public', 'mixamo', 'female.glb')
for (const [label, file] of [['male', male], ['female', female]]) {
  if (!existsSync(file)) throw new Error(`character file missing: ${label}`)
}
process.env.MIXAMO_MALE = male
process.env.MIXAMO_FEMALE = female
process.env.PREVIEW_OUT_FILE = process.env.PREVIEW_OUT_FILE || '/workspace/agent/medquest-az-work/published/medquest-preview-mixamo.html'
await import('./build.mjs')
