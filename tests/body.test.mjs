// Stage 4 unit tests: body view helpers, marker placement (bug h), breathing, WebGL check,
// and a guard that the 3D body is procedural only. Run with: npm test.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as THREE from 'three'
import { markerPlacements, figurePointTo3D, breathingPeriodSeconds, webglAvailable, FIGURE, figureVariantFromText, figureProportions, figureMarkerPosition } from '../src/engine/body.js'
import { buildFigure, disposeFigure, ringLoft } from '../components/body/buildBody.js'
import { bodyCues, BODY_CUES } from '../src/engine/body.js'
import { CAUSAL_BY_ID } from '../src/cases/causal/index.js'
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
  const files = ['../components/CausalBody3D.jsx', '../components/body/buildBody.js']
  for (const f of files) {
    const src = readFileSync(new URL(f, import.meta.url), 'utf8')
    assert.doesNotMatch(src, /useGLTF|GLTFLoader|TextureLoader|\.glb|\.gltf|\.png|\.jpg|\/public\//)
  }
  const built = readFileSync(new URL('../components/body/buildBody.js', import.meta.url), 'utf8')
  assert.match(built, /ringLoft/)
  assert.match(built, /SphereGeometry/)
})

test('age and sex are read from the vignette', () => {
  assert.deepEqual(figureVariantFromText('A 4-year-old boy develops pain.'), { sex: 'male', child: true })
  assert.deepEqual(figureVariantFromText('A 34-year-old woman has a fever.'), { sex: 'female', child: false })
  assert.equal(figureVariantFromText('A 6-month-old infant is unwell.').child, true)
  assert.equal(figureVariantFromText('').child, false)
})

test('figure proportions: female shoulders narrower, child scaled down with a larger head', () => {
  const male = figureProportions({ sex: 'male', child: false })
  const female = figureProportions({ sex: 'female', child: false })
  const child = figureProportions({ sex: 'male', child: true })
  assert.ok(female.shoulder < male.shoulder)
  assert.ok(child.scale < 0.7)
  assert.ok(child.headScale > 1)
})

test('built adult and child bodies have realistic height and sit on the floor', () => {
  const adult = new THREE.Box3().setFromObject(buildFigure({ sex: 'male', child: false }).root)
  const child = new THREE.Box3().setFromObject(buildFigure({ sex: 'male', child: true }).root)
  const adultH = adult.max.y - adult.min.y
  const childH = child.max.y - child.min.y
  assert.ok(adultH > 3.5 && adultH < 4.2, `adult height ${adultH}`)
  const ratio = childH / adultH
  assert.ok(ratio > 0.5 && ratio < 0.65, `child ratio ${ratio}`)
  assert.ok(Math.abs(adult.min.y + 1.92) < 0.15, `feet at ${adult.min.y}`)
  // Standing body is centred on the origin, so the figure fits the camera.
  assert.ok(Math.abs((adult.max.y + adult.min.y) / 2) < 0.05)
  assert.ok(Math.abs((child.max.y + child.min.y) / 2) < 0.05)
})

test('every sign marker lands inside the body outline for both variants', () => {
  const anchors = [[100, 42], [100, 84], [100, 128], [100, 185], [150, 185], [48, 230], [80, 330], [100, 260]]
  for (const variant of [{ sex: 'male', child: false }, { sex: 'female', child: false }, { sex: 'male', child: true }]) {
    for (const [x, y] of anchors) {
      const p = figureMarkerPosition(x, y, variant)
      // The arm anchor sits on the arm itself, about half a unit out from the midline.
      assert.ok(Math.abs(p.x) <= 0.56, `x ${p.x} for ${JSON.stringify(variant)}`)
      assert.ok(p.y > -2.1 && p.y < 2.1, `y ${p.y} for ${JSON.stringify(variant)}`)
      assert.ok(p.z > 0.15, `z ${p.z} should be in front of the body`)
    }
  }
})

test('ring loft builds a closed, smooth mesh with normals', () => {
  const g = ringLoft([{ y: 1, rx: 0.3, rz: 0.2 }, { y: 0, rx: 0.3, rz: 0.2 }], 12)
  assert.ok(g.attributes.position.count > 0)
  assert.ok(g.attributes.normal && g.attributes.normal.count === g.attributes.position.count)
  assert.ok(g.index.count % 3 === 0)
})

test('forearm abscess draft still produces a valid sign list', () => {
  const body = bodySignState(createRun(forearmAbscess, 1))
  assert.ok(Array.isArray(body.visible))
  assert.equal(markerPlacements(body.visible).length, body.visible.length)
})

const allSigns = id => CAUSAL_BY_ID[id].signs.map(x => ({ ...x, visible: true }))

test('sign wording maps to body cues on the real causal cases', () => {
  assert.deepEqual(bodyCues([]), [])
  assert.ok(bodyCues(allSigns('meningococcemia')).includes('purpura'))
  assert.ok(bodyCues(allSigns('meningococcemia')).includes('cyanosis'))
  assert.ok(bodyCues(allSigns('tuberculosis')).includes('pallor'))
  assert.ok(bodyCues(allSigns('tuberculosis')).includes('sweat'))
  assert.ok(bodyCues(allSigns('typhoid')).includes('roseSpots'))
  assert.ok(bodyCues(allSigns('diphtheria')).includes('bullNeck'))
  // a blue-green discharge is not a bluish body
  assert.ok(!bodyCues(allSigns('pseudomonas-burn')).includes('cyanosis'))
  for (const name of bodyCues(allSigns('tuberculosis'))) assert.ok(BODY_CUES.includes(name))
})

test('cues come from the visible list only (the case passes body.visible)', () => {
  const run = createRun(CAUSAL_BY_ID.tuberculosis, 1)
  const body = bodySignState(run)
  assert.deepEqual(bodyCues([]), [])
  const fromVisible = bodyCues(body.visible)
  for (const name of fromVisible) assert.ok(BODY_CUES.includes(name))
})

const skinOf = built => built.root.getObjectByName('cranium').material

test('pallor makes the skin paler than the default skin', () => {
  const plain = buildFigure({ sex: 'male' }, {})
  const pale = buildFigure({ sex: 'male' }, { cues: ['pallor'] })
  const lum = c => c.r + c.g + c.b
  assert.ok(lum(skinOf(pale).color) > lum(skinOf(plain).color))
  disposeFigure(plain)
  disposeFigure(pale)
})

test('sign cues add their visual parts and leave others out', () => {
  const built = buildFigure({ sex: 'female' }, { cues: ['roseSpots', 'purpura', 'sweat', 'sunkenEyes', 'neckNodes', 'flush'] })
  const names = new Set()
  built.root.traverse(o => names.add(o.name))
  assert.ok(names.has('rose-spot'))
  assert.ok(names.has('purpura'))
  assert.ok(names.has('sweat-bead'))
  assert.ok(names.has('neck-node-l'))
  assert.ok(names.has('blush-l'))
  assert.ok(built.chest && built.chest.name === 'chest')
  const plain = buildFigure({ sex: 'male' }, {})
  const plainNames = new Set()
  plain.root.traverse(o => plainNames.add(o.name))
  assert.ok(!plainNames.has('rose-spot'))
  assert.ok(!plainNames.has('sweat-bead'))
  assert.equal(plain.root.getObjectByName('blush-l').visible, false)
  disposeFigure(built)
  disposeFigure(plain)
})
