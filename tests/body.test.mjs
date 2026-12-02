// Stage 4 unit tests: body view helpers, marker placement (bug h), breathing, WebGL check,
// and a guard that the 3D body is procedural only. Run with: npm test.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { markerPlacements, figurePointTo3D, breathingPeriodSeconds, webglAvailable, FIGURE } from '../src/engine/body.js'
import { createRun } from '../src/engine/run.js'
import { bodySignState } from '../src/engine/signs.js'
import { ehecHus } from '../src/cases/causal/ehec-hus.js'
import { forearmAbscess } from '../src/cases/causal/forearm-abscess.js'

const sign = (id, region) => ({ id, label: id, text: `${id} text`, region, visible: true })

test('every visible sign gets its own marker, even when several share a region (bug h)', () => {
  const visible = [sign('a', 'abdomen'), sign('b', 'abdomen'), sign('c', 'abdomen'), sign('d', 'general')]
  const m = markerPlacements(visible)
  assert.equal(m.length, visible.length)
  const keys = new Set(m.map(p => `${p.x},${p.y}`))
  assert.equal(keys.size, visible.length, 'no two markers on the same spot')
})

test('markers are numbered in list order and stay inside the figure', () => {
  const visible = [sign('a', 'face'), sign('b', 'face'), sign('c', 'flank'), sign('d', 'general')]
  const m = markerPlacements(visible)
  assert.deepEqual(m.map(p => p.number), [1, 2, 3, 4])
  for (const p of m) {
    assert.ok(p.x >= FIGURE.margin && p.x <= FIGURE.width - FIGURE.margin, `x in range for ${p.id}`)
    assert.ok(p.y >= FIGURE.margin && p.y <= FIGURE.height - FIGURE.margin, `y in range for ${p.id}`)
  }
  assert.equal(m[0].label, 'a')
  assert.equal(m[0].text, 'a text')
})

test('no visible signs gives no markers', () => {
  assert.deepEqual(markerPlacements([]), [])
})

test('the EHEC case shows all three signs as markers at the starting illness level', () => {
  const body = bodySignState(createRun(ehecHus, 1))
  const markers = markerPlacements(body.visible)
  assert.equal(body.visible.length, 3)
  assert.equal(markers.length, 3)
  assert.equal(markers.length + body.notShownCount, ehecHus.signs.length)
})

test('figure points map to world units, centred and y up', () => {
  assert.deepEqual(figurePointTo3D(100, 210), { x: 0, y: 0, z: 0 })
  const top = figurePointTo3D(100, 42)
  assert.ok(top.y > 1.5)
  const left = figurePointTo3D(48, 230)
  assert.ok(left.x < 0)
})

test('breathing period follows the respiratory rate and is absent without one', () => {
  assert.equal(breathingPeriodSeconds(15), 4)
  assert.equal(breathingPeriodSeconds(60), 1)
  assert.equal(breathingPeriodSeconds(0), null)
  assert.equal(breathingPeriodSeconds(undefined), null)
  assert.equal(breathingPeriodSeconds(NaN), null)
  // Display clamp: a very high rate does not spin the animation faster than 4 per second.
  assert.equal(breathingPeriodSeconds(600), 1)
})

test('WebGL check tries webgl2, webgl, then experimental-webgl', () => {
  const canvas = contexts => ({ getContext: name => (contexts.includes(name) ? {} : null) })
  assert.equal(webglAvailable(() => canvas(['webgl2'])), true)
  assert.equal(webglAvailable(() => canvas(['webgl'])), true)
  assert.equal(webglAvailable(() => canvas(['experimental-webgl'])), true)
  assert.equal(webglAvailable(() => canvas([])), false)
})

test('WebGL check is false when the canvas cannot be created or throws', () => {
  assert.equal(webglAvailable(() => null), false)
  assert.equal(webglAvailable(() => { throw new Error('no canvas') }), false)
  assert.equal(webglAvailable(() => ({})), false)
})

test('the 3D body is procedural: no model, texture or /public file is loaded', () => {
  const src = readFileSync(new URL('../components/CausalBody3D.jsx', import.meta.url), 'utf8')
  assert.doesNotMatch(src, /useGLTF|GLTFLoader|TextureLoader|\.glb|\.gltf|\.png|\.jpg|\/public\//)
  assert.match(src, /sphereGeometry/)
  assert.match(src, /boxGeometry/)
})

test('forearm abscess draft still produces a valid sign list', () => {
  const body = bodySignState(createRun(forearmAbscess, 1))
  assert.ok(Array.isArray(body.visible))
  assert.equal(markerPlacements(body.visible).length, body.visible.length)
})
