// Visible-sign effects: which signs are drawn on the 3D body, how strong they are, the legend, and
// the decal and posture helpers. Run with: npm test.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import {
  BODY_CUES, EFFECT_TEXT, PROCEDURAL_BUILT_IN, signCues, bodyCues, severityLevel, decalPlan, posturePlan,
  signLegend, markerPlacements,
} from '../src/engine/body.js'
import { createRun } from '../src/engine/run.js'
import { bodySignState } from '../src/engine/signs.js'
import { CAUSAL_CASES } from '../src/cases/causal/index.js'
import { ehecHus } from '../src/cases/causal/ehec-hus.js'
import { forearmAbscess } from '../src/cases/causal/forearm-abscess.js'
import { staphAureusAbscess as staphAbscess } from '../src/cases/causal/staph-aureus-abscess.js'
import { strepPharyngitis } from '../src/cases/causal/strep-pharyngitis.js'
import { meningococcemia } from '../src/cases/causal/meningococcemia.js'
import { tuberculosis } from '../src/cases/causal/tuberculosis.js'
import { diphtheria } from '../src/cases/causal/diphtheria.js'
import { upecPyelonephritis } from '../src/cases/causal/upec-pyelonephritis.js'
import { typhoid } from '../src/cases/causal/typhoid.js'
import { cholera } from '../src/cases/causal/cholera.js'
import { tetanus } from '../src/cases/causal/tetanus.js'
import { buildDecals, decalLayers, surfaceAt, decalTexture, applyCharacterPosture, trunkAngle, shiverOffset } from '../components/body/visualEffects.js'

const sign = (label, text, region = 'general') => ({ id: label, label, text, region, visible: true })
// The cues drawn for a case at its start (seed 1), from the signs the body shows.
const realCues = c => bodyCues(bodySignState(createRun(c, 1)).visible)

test('every cue has a plain-words legend entry', () => {
  for (const cue of BODY_CUES) assert.ok(EFFECT_TEXT[cue], `missing legend text for ${cue}`)
})

test('the procedural-only cues are all cues the body knows', () => {
  for (const cue of PROCEDURAL_BUILT_IN) assert.ok(BODY_CUES.includes(cue), cue)
})

test('guarding, arching and shivering wording maps to its visual cue', () => {
  assert.deepEqual(signCues(sign('Holding the abdomen', 'Holding the abdomen', 'abdomen')), ['guard', 'handsBelly'])
  assert.deepEqual(signCues(sign('Guarding the right flank', 'Guarding', 'flank')), ['guard'])
  assert.ok(signCues(sign('Back arches in spasms', 'Back arches', 'back')).includes('arch'))
  assert.ok(signCues(sign('Shivering with rigors', 'Shivering', 'general')).includes('shiver'))
  assert.ok(signCues(sign('Swelling on the forearm', 'Swelling', 'arm')).includes('redPatch'))
})

test('a sign with no visual wording draws nothing', () => {
  assert.deepEqual(signCues(sign('Marked weight loss', 'Weight loss', 'general')), [])
  assert.deepEqual(bodyCues([sign('Marked weight loss', 'Weight loss', 'general')]), [])
  assert.deepEqual(bodyCues([sign('Grey membrane in the throat', 'Membrane', 'face')]), ['membrane'])
})

test('severity follows the illness value and stays between 0 and 1', () => {
  assert.equal(severityLevel(undefined), 0.5)
  assert.equal(severityLevel(0.1), 0)
  assert.equal(severityLevel(0.95), 1)
  assert.ok(severityLevel(0.7) >= severityLevel(0.4))
  for (const v of [-2, 0, 0.3, 0.5, 0.8, 1, 3]) {
    const s = severityLevel(v)
    assert.ok(s >= 0 && s <= 1, String(v))
  }
})

test('a stronger picture paints more decals and with more opacity', () => {
  const mild = decalPlan(['roseSpots'], 0)
  const bad = decalPlan(['roseSpots'], 1)
  assert.ok(bad[0].points.length >= mild[0].points.length)
  assert.ok(bad[0].opacity > mild[0].opacity)
  assert.deepEqual(decalPlan(['unknownCue'], 1), [])
})

test('posture is zero without its cue and moves with severity when present', () => {
  assert.deepEqual(posturePlan([], 0.5), { lean: 0, arch: 0, slump: 0, shiver: 0, arms: null })
  assert.ok(posturePlan(['arch'], 1).arch > posturePlan(['arch'], 0).arch)
  assert.ok(posturePlan(['guard'], 0.5).lean > 0)
  assert.ok(trunkAngle(posturePlan(['arch'], 0.5)) < 0)
  assert.ok(trunkAngle(posturePlan(['guard'], 0.5)) > 0)
  assert.ok(posturePlan(['shiver'], 0.5).shiver > 0)
  assert.ok(posturePlan(['slump'], 0.5).slump > 0)
})

test('the legend names each sign and says whether it is drawn', () => {
  const run = createRun(ehecHus, 3)
  const body = bodySignState(run)
  const markers = markerPlacements(body.visible)
  const legend = signLegend(body.visible, markers)
  assert.equal(legend.length, markers.length)
  for (const row of legend) {
    assert.ok(row.label)
    assert.equal(row.drawn, row.effects.length > 0)
  }
  const guard = legend.find(r => /abdomen/i.test(r.label))
  assert.ok(guard && guard.drawn)
  const dry = legend.find(r => /mucous/i.test(r.label))
  assert.ok(dry && dry.drawn === false)
})

test('the illness value reaches the body state only when the case shows it', () => {
  const body = bodySignState(createRun(ehecHus, 3))
  assert.equal(typeof body.illness, 'number')
  assert.ok(!JSON.stringify(body).includes('kidneyRisk'))
})

test('real cases draw the signs they should', () => {
  const cues = c => bodyCues(bodySignState(createRun(c, 1)).visible)
  assert.ok(cues(cholera).includes('tent'))
  assert.ok(cues(cholera).includes('sunkenEyes'))
  assert.ok(cues(tetanus).includes('grin'))
  assert.ok(cues(tetanus).includes('arch'))
  assert.ok(CAUSAL_CASES.length >= 4)
})

test('the decal texture is not made without a DOM', () => {
  assert.equal(decalTexture('roseSpots'), null)
})

test('the raycast finds the front surface of a box', () => {
  const box = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1))
  box.updateMatrixWorld(true)
  const hit = surfaceAt(box, 0, 0)
  assert.ok(hit)
  assert.ok(Math.abs(hit.point.z - 0.5) < 1e-6)
})

test('decals are solid colour discs, so they are made in plain node too, and no texture is needed', () => {
  assert.equal(decalTexture('roseSpots'), null)
  const box = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1))
  const holder = new THREE.Group()
  holder.add(box)
  const parts = buildDecals(box, decalPlan(['roseSpots'], 0.5), (x, y) => ({ x: (x - 100) / 200, y: (y - 200) / 200 }))
  assert.ok(parts.group.children.length > 0)
  holder.add(parts.group)
  parts.dispose()
  assert.equal(parts.group.parent, null)
})

test('an arch and a slump are applied to the character bones', () => {
  const spine = new THREE.Object3D()
  const head = new THREE.Object3D()
  const character = new THREE.Object3D()
  character.userData.spineBones = [{ bone: spine, base: spine.quaternion.clone() }]
  character.userData.headBones = [{ bone: head, base: head.quaternion.clone() }]
  applyCharacterPosture(character, posturePlan(['arch', 'slump'], 0.5))
  assert.ok(spine.quaternion.angleTo(new THREE.Quaternion()) > 0)
  assert.ok(head.quaternion.angleTo(new THREE.Quaternion()) > 0)
})

test('shivering moves the body a little and only when asked', () => {
  assert.equal(shiverOffset(posturePlan([], 0.5), 1), 0)
  assert.ok(Math.abs(shiverOffset(posturePlan(['shiver'], 0.5), 0.3)) <= posturePlan(['shiver'], 0.5).shiver)
})

test('a burn is several matte zones per point (heat, blister, dead skin), with no gloss, and the same layout each time', () => {
  const layers = decalLayers('burn')
  assert.ok(layers.length >= 5, 'a burn has several zones')
  const colours = new Set(layers.map(l => l.c))
  assert.ok(colours.size >= 5, 'the zones are different colours')
  assert.ok(layers.every(l => l.matte), 'every burn zone is matte')
  const box = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1))
  box.updateMatrixWorld(true)
  const plan = decalPlan(['burn'], 0.5)
  const point = (x, y) => ({ x: (x - 100) / 200, y: (y - 200) / 200 })
  const a = buildDecals(box, plan, point)
  const b = buildDecals(box, plan, point)
  assert.equal(a.group.children.length, plan[0].points.length)
  assert.equal(a.group.children[0].children.length, layers.length)
  assert.ok(a.group.children[0].children.every(m => m.material.isMeshStandardMaterial))
  const sig = g => g.children.map(h => h.children.map(m => m.geometry.attributes.position.array.join(',')).join('|')).join('#')
  assert.equal(sig(a.group), sig(b.group), 'same case, same layout')
  a.dispose()
  b.dispose()
})

test('the abscess cues: a red swelling gets a pale centre, a pointing pus head too', () => {
  assert.deepEqual(signCues(sign('Swollen, red forearm', 'Red, warm, swollen area on the forearm', 'arm')), ['redPatch', 'pusHead'])
  assert.deepEqual(signCues(sign('Swelling on the forearm', 'Red, hot, fluctuant swelling with a pointing pus head', 'arm')), ['redPatch', 'pusHead'])
  assert.deepEqual(signCues(sign('Red swollen forearm', 'Red and swollen', 'face')), [])
  assert.ok(realCues(forearmAbscess).includes('redPatch'))
  assert.ok(realCues(forearmAbscess).includes('pusHead'))
  assert.ok(realCues(staphAbscess).includes('pusHead'))
})

test('the real cases show the cues each one needs', () => {
  const cue = realCues
  assert.ok(cue(strepPharyngitis).includes('flush'))
  assert.ok(cue(meningococcemia).includes('purpura'))
  assert.ok(cue(tuberculosis).includes('pallor'))
  assert.ok(cue(tuberculosis).includes('sweat'))
  assert.ok(cue(diphtheria).includes('bullNeck'))
  assert.ok(cue(ehecHus).includes('pallor'))
  assert.ok(cue(upecPyelonephritis).includes('flush'))
  assert.ok(cue(upecPyelonephritis).includes('shiver'))
  assert.ok(cue(upecPyelonephritis).includes('flankHand'))
  assert.ok(cue(typhoid).includes('roseSpots'))
})

test('every visible-sign cue is matte or flat: no shine, no clear coat, on any decal', () => {
  const box = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1))
  box.updateMatrixWorld(true)
  const point = (x, y) => ({ x: (x - 100) / 200, y: (y - 200) / 200 })
  for (const kind of BODY_CUES) {
    if (!decalLayers(kind).length) continue
    const d = buildDecals(box, decalPlan([kind], 1), point)
    d.group.traverse(o => {
      if (!o.isMesh) return
      const m = o.material
      const flat = m.isMeshBasicMaterial
      const matte = m.isMeshStandardMaterial && m.roughness === 1 && m.metalness === 0 && !m.isMeshPhysicalMaterial
      assert.ok(flat || matte, `${kind} is not matte`)
    })
    d.dispose()
  }
})

test('every visible-sign cue lays out the same way each time (seeded)', () => {
  const box = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1))
  box.updateMatrixWorld(true)
  const point = (x, y) => ({ x: (x - 100) / 200, y: (y - 200) / 200 })
  const sig = g => g.children.map(h => h.children.map(m => m.geometry.attributes.position.array.join(',')).join('|')).join('#')
  for (const kind of BODY_CUES) {
    if (!decalLayers(kind).length) continue
    const plan = decalPlan([kind], 0.5)
    const a = buildDecals(box, plan, point)
    const b = buildDecals(box, plan, point)
    assert.equal(sig(a.group), sig(b.group), `${kind} changes between two builds`)
    a.dispose()
    b.dispose()
  }
})
