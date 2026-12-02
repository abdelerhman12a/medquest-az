// Sign-to-pose match: every visible sign whose wording describes a posture (hands over the abdomen,
// bent forward, arched back, drooping head, shaking, a hand on the flank) must be drawn on the body,
// and the pose must reach the figure. Run with: npm test.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import { CAUSAL_CASES } from '../src/cases/causal/index.js'
import { createRun } from '../src/engine/run.js'
import { bodySignState } from '../src/engine/signs.js'
import { signCues, posturePlan, signLegend, markerPlacements } from '../src/engine/body.js'
import { poseArms, poseCharacterArms } from '../components/body/visualEffects.js'

const POSE_WORDS = /\b(hands?|holds?|holding|guard\w*|bent|arch\w*|slump\w*|drows\w*|shiver\w*|rigors?|grin|clench\w*)\b/i

// Every sign of every case, as it reads when the sign is visible.
function allSigns() {
  const out = []
  for (const c of CAUSAL_CASES) for (const s of c.signs) out.push({ caseId: c.id, sign: { ...s, visible: true } })
  return out
}

test('a sign that says both hands are over the abdomen puts the hands on the belly', () => {
  const ehec = CAUSAL_CASES.find(c => c.id === 'ehec-hus')
  const sign = ehec.signs.find(s => /abdomen/i.test(s.text) && /hands/i.test(s.text))
  assert.ok(sign, 'EHEC case has the hands-over-abdomen sign')
  const cues = signCues(sign)
  assert.ok(cues.includes('handsBelly'), `cues: ${cues}`)
  assert.ok(cues.includes('guard'), 'the bent-forward guard still applies')
  assert.equal(posturePlan(cues, 0.5).arms, 'belly')
  assert.ok(posturePlan(cues, 0.5).lean > 0, 'the trunk leans forward')
})

test('a hand on the flank puts one hand on the flank, not both on the belly', () => {
  const upec = CAUSAL_CASES.find(c => c.id === 'upec-pyelonephritis')
  const sign = upec.signs.find(s => /flank/i.test(s.text) && /hand/i.test(s.text))
  assert.ok(sign)
  const plan = posturePlan(signCues(sign), 0.5)
  assert.equal(plan.arms, 'flank')
  assert.ok(plan.lean > 0)
})

test('every sign with posture wording is drawn on the body (no listed-only posture)', () => {
  for (const { caseId, sign } of allSigns()) {
    if (!POSE_WORDS.test(`${sign.label} ${sign.text}`)) continue
    const cues = signCues(sign)
    assert.ok(cues.length > 0, `${caseId}: "${sign.label}" has posture wording but no cue`)
    const legend = signLegend([sign], [{ id: sign.id, number: 1, label: sign.label }])
    assert.equal(legend[0].drawn, true, `${caseId}: "${sign.label}" is not drawn`)
  }
})

test('posture cues reach the figure for the EHEC case once the sign is visible', () => {
  const ehec = CAUSAL_CASES.find(c => c.id === 'ehec-hus')
  const run = createRun(ehec, 1)
  const visible = bodySignState(run).visible
  const shown = visible
  const markers = markerPlacements(shown)
  const legend = signLegend(shown, markers)
  const row = legend.find(r => r.id === 'holding-abdomen')
  assert.ok(row && row.drawn && row.effects.some(e => /hands/.test(e)), JSON.stringify(row))
})

test('procedural arms: belly pose turns both shoulders forward and bends the elbows', () => {
  const mk = name => {
    const shoulder = new THREE.Group()
    const elbow = new THREE.Group()
    elbow.name = 'elbow'
    shoulder.add(elbow)
    return { shoulder, elbow, name }
  }
  const L = mk('l')
  const R = mk('r')
  const built = { armL: L.shoulder, armR: R.shoulder }
  poseArms(built, 'belly', 0, true)
  assert.ok(L.shoulder.rotation.x < 0 && R.shoulder.rotation.x < 0, 'both arms forward')
  assert.ok(L.shoulder.rotation.z > 0 && R.shoulder.rotation.z < 0, 'both arms inward')
  assert.ok(L.elbow.rotation.x < -0.5 && R.elbow.rotation.x < -0.5, 'both elbows bent')
  poseArms(built, null, 0, true)
  assert.equal(L.elbow.rotation.x, 0.12)
  assert.equal(R.shoulder.rotation.x, 0)
})

// A small skeleton: two arms hanging from shoulders at x = +/-0.25, the figure facing +z.
function skeleton() {
  const root = new THREE.Group()
  const bone = (name, x, y) => {
    const b = new THREE.Bone()
    b.name = name
    b.position.set(x, y, 0)
    return b
  }
  const parts = []
  for (const [side, x] of [['Left', 0.25], ['Right', -0.25]]) {
    const arm = bone(`mixamorig${side}Arm`, x, 1.3)
    const out = x > 0 ? 0.3 : -0.3
    const fore = bone(`mixamorig${side}ForeArm`, out, -0.6)
    const hand = bone(`mixamorig${side}Hand`, 0.05 * Math.sign(out), -0.56)
    fore.add(hand)
    arm.add(fore)
    root.add(arm)
    parts.push({ arm, fore, hand })
  }
  root.updateMatrixWorld(true)
  root.userData.armBones = parts.flatMap(p => [p.arm, p.fore].map(bone => ({ bone, base: bone.quaternion.clone() })))
  return { root, parts }
}

test('Mixamo arms: belly pose brings the hands forward and toward the midline, and clearing it restores the hang', () => {
  const { root, parts } = skeleton()
  const handAt = p => p.hand.getWorldPosition(new THREE.Vector3())
  const hang = parts.map(handAt)
  poseCharacterArms(root, 'belly')
  for (let i = 0; i < parts.length; i++) {
    const now = handAt(parts[i])
    assert.ok(now.z > 0.25, `hand ${i} is in front of the body (z ${now.z.toFixed(2)})`)
    assert.ok(Math.abs(now.x) < Math.abs(hang[i].x), `hand ${i} moved toward the midline`)
    assert.ok(now.y < 1.0 && now.y > 0.2, `hand ${i} is at belly height (y ${now.y.toFixed(2)})`)
  }
  poseCharacterArms(root, null)
  for (let i = 0; i < parts.length; i++) {
    const back = handAt(parts[i])
    assert.ok(Math.abs(back.x - hang[i].x) < 1e-6 && Math.abs(back.z - hang[i].z) < 1e-6, 'hang restored')
  }
})
