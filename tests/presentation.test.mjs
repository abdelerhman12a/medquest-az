// Presentation auditor checks (scripts/presentation/checks.mjs) and the visible cues they rely on.
// Pure functions only (no browser). Run with: npm test.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { decalPlan, posturePlan, bodyCues } from '../src/engine/body.js'
import {
  THRESHOLDS, markerChecks, signSetChecks, badgeChecks, coverageChecks, postureChecks, cueChecks,
  changedPixels, effectCheck, verdict,
} from '../scripts/presentation/checks.mjs'

const marker = (over = {}) => ({ id: 's1', number: 1, label: 'Flushed cheeks', text: 'Child with flushed cheeks.', x: 100, y: 100, inView: true, occluded: false, ...over })
const payload = (over = {}) => ({
  width: 390, height: 844, character: true, cues: [],
  markers: [marker()], coverage: { height: 0.8, width: 0.5 },
  pose: { lean: 0, arch: 0, slump: 0, shiver: 0, arms: null },
  ...over,
})

test('a marker off the picture or hidden behind the body is reported by its number and label', () => {
  assert.deepEqual(markerChecks(payload()), [])
  const off = markerChecks(payload({ markers: [marker({ inView: false })] }))
  assert.equal(off.length, 1)
  assert.match(off[0], /sign 1 \(Flushed cheeks\) is off the picture/)
  const hidden = markerChecks(payload({ markers: [marker({ occluded: true, number: 2 })] }))
  assert.match(hidden[0], /sign 2 .* is hidden behind the body/)
})

test('the signs on the figure must be the case signs at this step, both ways', () => {
  const p = payload({ markers: [marker({ id: 'a' }), marker({ id: 'b', number: 2 })] })
  assert.deepEqual(signSetChecks(p, ['a', 'b']), [])
  assert.match(signSetChecks(p, ['a', 'c']).join(' '), /expected sign not on the figure: c/)
  assert.match(signSetChecks(p, ['a']).join(' '), /sign on the figure but not in the case at this step: b/)
})

test('the numbered list and the numbered badges must match the markers', () => {
  const p = payload({ markers: [marker({ number: 1 }), marker({ id: 's2', number: 2 })] })
  assert.deepEqual(badgeChecks(p, 2, ['1', '2']), [])
  assert.match(badgeChecks(p, 2, ['2'])[0], /numbered badges \(2\) do not match/)
  assert.match(badgeChecks(p, 1, ['1', '2'])[0], /numbered list has 1 items for 2 markers/)
})

test('the figure must fill at least the threshold share of the frame height', () => {
  assert.equal(THRESHOLDS.minFigureHeight, 0.6)
  assert.deepEqual(coverageChecks(payload({ coverage: { height: 0.6, width: 0.4 } })), [])
  assert.match(coverageChecks(payload({ coverage: { height: 0.45, width: 0.4 } }))[0], /fills 45% of the frame height/)
})

test('posture must match the wording of the signs both ways', () => {
  const guard = [{ label: 'Guarding the right flank', text: 'Leans forward and holds the flank.' }]
  const flankOnly = payload({ pose: { lean: 0.2, arch: 0, slump: 0, shiver: 0, arms: 'flank' } })
  assert.deepEqual(postureChecks(flankOnly, guard), [])
  assert.match(postureChecks(payload(), guard).join(' '), /the case describes a hand on the flank/)
  assert.match(postureChecks(flankOnly, []).join(' '), /the figure shows a hand on the flank, the case does not describe it/)
  const arch = [{ label: 'Back arches in spasms', text: '' }]
  assert.deepEqual(postureChecks(payload({ pose: { lean: 0, arch: 0.3, slump: 0, shiver: 0, arms: null } }), arch), [])
})

test('body cues on the figure must equal the cues of the case signs', () => {
  assert.deepEqual(cueChecks(payload({ cues: ['flush', 'neckNodes'] }), ['neckNodes', 'flush']), [])
  assert.match(cueChecks(payload({ cues: ['flush'] }), ['flush', 'neckNodes'])[0], /differ from the case data/)
})

test('changed pixels are counted only inside the region and above the level', () => {
  const w = 4
  const h = 4
  const a = new Uint8ClampedArray(w * h * 4).fill(0)
  const b = new Uint8ClampedArray(w * h * 4).fill(0)
  // one pixel changes by 30 inside the region; one changes by 10 (below the level); one changes outside it
  b[(1 * w + 1) * 4] = 30
  b[(2 * w + 2) * 4 + 1] = 10
  b[(3 * w + 3) * 4] = 99
  assert.equal(changedPixels(a, b, w, h, 1, 1, 1, 18), 1)
  // a wider region also takes in the pixel at (3,3); the change of 10 stays below the level
  assert.equal(changedPixels(a, b, w, h, 1.5, 1.5, 2, 18), 2)
})

test('an effect check needs enough changed pixels', () => {
  assert.deepEqual(effectCheck(THRESHOLDS.changedPixels, 'Flushed cheeks'), [])
  assert.match(effectCheck(3, 'Flushed cheeks')[0], /no visible change at "Flushed cheeks"/)
})

test('verdict is PASS only with no reasons', () => {
  assert.equal(verdict([]), 'PASS')
  assert.equal(verdict(['x']), 'FAIL')
})

test('flush cheeks: the flush cue paints a cheek decal on the body', () => {
  const plan = decalPlan(['flush'], 0.5)
  assert.equal(plan.length, 1)
  assert.equal(plan[0].kind, 'flush')
  assert.equal(plan[0].points.length, 2)
  assert.equal(decalPlan(['flush'], 1)[0].points.length, 2)
})

test('the posture plan follows the body cues', () => {
  assert.equal(posturePlan(['handsBelly']).arms, 'belly')
  assert.equal(posturePlan(['flankHand']).arms, 'flank')
  assert.equal(posturePlan([]).arms, null)
  assert.equal(posturePlan(['arch']).arch > 0, true)
  assert.equal(posturePlan(['guard']).lean > 0, true)
})

test('a sign with a body cue gives that cue (strep: flush and neck nodes)', () => {
  const cues = bodyCues([
    { id: 'strep-pharyngitis-sign-1', label: 'Flushed cheeks', text: 'Child with flushed cheeks.' },
    { id: 'strep-pharyngitis-sign-2', label: 'Tender neck lymph nodes', text: 'Tender, enlarged lumps on both sides of the neck (cervical lymph nodes).' },
  ])
  assert.ok(cues.includes('flush'))
  assert.ok(cues.includes('neckNodes'))
})

test('a burn needs several colour zones in its area; one flat colour fails', async () => {
  const { zoneCheck, changedColourGroups } = await import('../scripts/presentation/checks.mjs')
  assert.deepEqual(zoneCheck(5, 'burn'), [])
  assert.equal(zoneCheck(1, 'burn').length, 1)
  // A 4x1 strip of pixels changed to two colours: one group of colour per distinct colour.
  const a = new Uint8ClampedArray([200, 40, 40, 255, 240, 226, 180, 255, 22, 16, 16, 255, 200, 40, 40, 255])
  const b = new Uint8ClampedArray([80, 80, 80, 255, 80, 80, 80, 255, 80, 80, 80, 255, 80, 80, 80, 255])
  assert.equal(changedColourGroups(a, b, 4, 1, 2, 0, 3), 3)
})
