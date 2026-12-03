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
import { cholera } from '../src/cases/causal/cholera.js'
import { tetanus } from '../src/cases/causal/tetanus.js'
import { buildDecals, surfaceAt, decalTexture, applyCharacterPosture, trunkAngle, shiverOffset } from '../components/body/visualEffects.js'

const sign = (label, text, region = 'general') => ({ id: label, label, text, region, visible: true })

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
  assert.deepEqual(bodyCues([sign('Grey membrane in the throat', 'Membrane', 'face')]), [])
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
