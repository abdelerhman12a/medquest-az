// Stage 3 unit tests: the sign system is the single source of what the patient shows.
// Run with: npm test (Node built-in test runner).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseCase, SIGN_REGION } from '../src/engine/schema.js'
import { createRun, step } from '../src/engine/run.js'
import { signsFor, bodySignState, revealHidden } from '../src/engine/signs.js'
import { REGION_ANCHORS, anchorFor } from '../src/engine/regions.js'
import { CAUSAL_CASES } from '../src/cases/causal/index.js'
import { ehecHus } from '../src/cases/causal/ehec-hus.js'
import { forearmAbscess } from '../src/cases/causal/forearm-abscess.js'

const clone = () => structuredClone(ehecHus)
const expectFail = raw => assert.throws(() => parseCase(raw))

test('every causal case still parses with the sign field', () => {
  assert.equal(CAUSAL_CASES.length, 12)
  for (const c of CAUSAL_CASES) assert.ok(Array.isArray(c.signs))
  assert.equal(ehecHus.signs.length, 3)
  assert.equal(forearmAbscess.signs.length, 1)
})

test('a case with no signs field gets an empty sign list by default', () => {
  const raw = clone()
  delete raw.signs
  assert.deepEqual(parseCase(raw).signs, [])
})

test('signs show only when the variable reaches its threshold', () => {
  const low = structuredClone(ehecHus)
  low.variables[0].initial = 0.39
  const caseLow = parseCase(low)
  const hiddenNow = signsFor(caseLow, { illness: 0.39, kidneyRisk: 0 })
  assert.ok(hiddenNow.every(s => s.visible === false))

  const atThreshold = signsFor(ehecHus, { illness: 0.4, kidneyRisk: 0 })
  assert.ok(atThreshold.every(s => s.visible === true))
})

test('bodySignState reports hidden counts and groups visible signs by region', () => {
  const run = createRun(ehecHus, 3)
  const state = bodySignState(run)
  assert.equal(state.visible.length, 3)
  assert.equal(state.notShownCount, 0)
  assert.deepEqual(state.byRegion.abdomen, ['holding-abdomen'])
  assert.deepEqual(state.byRegion.face, ['dry-mucosa'])
  assert.deepEqual(state.byRegion.general, ['pale-tired'])
})

test('bodySignState never exposes hidden variables', () => {
  const run = createRun(ehecHus, 3)
  const json = JSON.stringify(bodySignState(run))
  assert.ok(!json.includes('kidneyRisk'))
  const reveal = revealHidden(run)
  assert.ok(reveal.some(v => v.id === 'kidneyRisk' && v.hidden === true))
})

test('forearm sign is visible at its starting abscess burden', () => {
  const run = createRun(forearmAbscess, 1)
  const state = bodySignState(run)
  assert.deepEqual(state.byRegion.arm, ['forearm-swelling'])
  assert.equal(state.notShownCount, 0)
})

test('a sign tied to a variable that is not in the case fails the schema', () => {
  const raw = clone()
  raw.signs[0].visibleWhen.variable = 'nonexistent'
  expectFail(raw)
})

test('a duplicate sign id fails the schema', () => {
  const raw = clone()
  raw.signs[1].id = raw.signs[0].id
  expectFail(raw)
})

test('a sign in an unknown region fails the schema', () => {
  const raw = clone()
  raw.signs[0].region = 'knee'
  expectFail(raw)
})

test('a threshold outside 0..1 fails the schema', () => {
  const raw = clone()
  raw.signs[0].visibleWhen.atLeast = 1.5
  expectFail(raw)
})

test('a sign without provenance fails the schema', () => {
  const raw = clone()
  delete raw.signs[0].provenance
  expectFail(raw)
})

test('every sign region has a place on the body figure', () => {
  for (const region of SIGN_REGION.options) {
    const p = anchorFor(region)
    assert.ok(p && typeof p.x === 'number' && typeof p.y === 'number', `missing anchor for ${region}`)
    assert.ok(p.x >= 0 && p.x <= 200 && p.y >= 0 && p.y <= 420, `anchor for ${region} is off the figure`)
  }
  assert.equal(Object.keys(REGION_ANCHORS).length, SIGN_REGION.options.length)
})

test('anchorFor rejects an unknown region', () => {
  assert.throws(() => anchorFor('knee'))
})

test('a sign text is the same whether read from the body state or the sign list', () => {
  const run = createRun(ehecHus, 5)
  const fromState = bodySignState(run).visible.map(s => s.text)
  const fromList = signsFor(ehecHus, { illness: 0.5, kidneyRisk: 0 }).map(s => s.text)
  assert.deepEqual(fromState, fromList)
})

test('signs stay consistent after an action advances the run', () => {
  const run = step(createRun(ehecHus, 5), 'history-exposure')
  const state = bodySignState(run)
  assert.equal(state.visible.length, 3)
  assert.equal(state.clock >= 0, true)
})
