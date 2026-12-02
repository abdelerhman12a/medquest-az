// Preview pipeline rules: hash routing, font floor, published head tags.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { pathFromHash } from '../scripts/preview/hash.js'
import { fontSizeViolations } from '../scripts/preview/fontfloor.js'

test('a hash that does not start with "/" routes to the home page', () => {
  assert.equal(pathFromHash('#abc123'), '/')
  assert.equal(pathFromHash(''), '/')
  assert.equal(pathFromHash('#'), '/')
  assert.equal(pathFromHash('#%E0%A4%A'), '/')
})

test('a "/" hash keeps its route, decoded', () => {
  assert.equal(pathFromHash('#/causal/ehec-hus'), '/causal/ehec-hus')
  assert.equal(pathFromHash('#/section/bacteriology%2D1'), '/section/bacteriology-1')
})

test('font floor flags sizes under 12px in CSS, inline style and SVG props', () => {
  assert.deepEqual(fontSizeViolations('.a{font-size:11px}'), ['font-size:11px'])
  assert.deepEqual(fontSizeViolations('.a{font-size: 11.5px}'), ['font-size: 11.5px'])
  assert.deepEqual(fontSizeViolations('{fontSize:"10.5px"}'), ['fontSize:"10.5px"'])
  assert.deepEqual(fontSizeViolations('<text fontSize="11">'), ['fontSize="11"'])
  assert.deepEqual(fontSizeViolations('.a{font-size:12px}.b{font-size:18px}'), [])
})

test('published preview, when present, has the host tags and no sub-12px text', { skip: !existsSync('/workspace/agent/medquest-az-work/published/medquest-preview.html') }, () => {
  const html = readFileSync('/workspace/agent/medquest-az-work/published/medquest-preview.html', 'utf8')
  assert.match(html, /<meta name="hyv-type" content="tool">/)
  assert.match(html, /<meta name="hyv-layout" content="document">/)
  assert.match(html, /<meta name="hyv-look" content="own">/)
  assert.deepEqual(fontSizeViolations(html), [])
  assert.doesNotMatch(html, /\/trial\/|\/candidate7\/|\.glb/)
})

test('unknown hash routes fall back to the case list, not a dead-end page', async () => {
  const { readFileSync } = await import('node:fs')
  const src = readFileSync(new URL('../scripts/preview/entry.jsx', import.meta.url), 'utf8')
  assert.ok(!src.includes('This page is not part of the preview'))
  assert.match(src, /else page = <HomePage \/>/)
})

test('the Mixamo preview, when present, has the host tags, the font floor and no WebAssembly module', { skip: !existsSync('/workspace/agent/medquest-az-work/published/medquest-preview-mixamo.html') }, () => {
  const html = readFileSync('/workspace/agent/medquest-az-work/published/medquest-preview-mixamo.html', 'utf8')
  assert.match(html, /<meta name="hyv-type" content="tool">/)
  assert.match(html, /<meta name="hyv-layout" content="document">/)
  assert.match(html, /<meta name="hyv-look" content="own">/)
  assert.deepEqual(fontSizeViolations(html), [])
  assert.doesNotMatch(html, /WebAssembly/, 'a WebAssembly compile fails under pages that block it')
})

test('the preview meshopt stand-in is off, so the Mixamo build never compiles WebAssembly', async () => {
  const { MeshoptDecoder } = await import('../scripts/preview/shims/no-meshopt.js')
  assert.equal(MeshoptDecoder.supported, false)
})
