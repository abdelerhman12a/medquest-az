// Stage 2 unit tests: schema, PRNG, append-only log, rewind, vitals rule, comparison.
// Run with: npm test (Node built-in test runner).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { unitDraw } from '../src/engine/prng.js'
import { parseCase, CaseFile } from '../src/engine/schema.js'
import { createRun, step, rewind, activeSteps, stateOf, vitalsFor, compareWithPreferred } from '../src/engine/run.js'
import { CAUSAL_CASES, CAUSAL_BY_ID } from '../src/cases/causal/index.js'
import { ehecHus } from '../src/cases/causal/ehec-hus.js'
import { CASES } from '../lib/cases.js'

const base = () => structuredClone(ehecHus)
const expectFail = raw => assert.throws(() => parseCase(raw))

test('PRNG is deterministic and stays in [0, 1)', () => {
  for (let i = 0; i < 200; i++) {
    const a = unitDraw(42, i)
    assert.equal(a, unitDraw(42, i))
    assert.ok(a >= 0 && a < 1)
  }
  assert.notEqual(unitDraw(1, 0), unitDraw(2, 0))
})

test('every causal case passes the Zod schema at load', () => {
  assert.equal(CAUSAL_CASES.length, 12)
  for (const c of CAUSAL_CASES) assert.doesNotThrow(() => CaseFile.parse(c))
  assert.equal(CAUSAL_BY_ID['ehec-hus'].title, 'Bloody Diarrhea After a Barbecue')
})

test('schema rejects unknown variables, duplicate actions and bad preferred paths', () => {
  const badVar = base(); badVar.actions[0].effects = [{ variable: 'nope', delta: 0.1, paramStatus: 'illustrative_needs_review' }]
  expectFail(badVar)
  const dup = base(); dup.actions.push(structuredClone(dup.actions[0]))
  expectFail(dup)
  const badPath = base(); badPath.preferredPath = ['missing-action']
  expectFail(badPath)
  const noIllness = base(); noIllness.variables = noIllness.variables.filter(v => v.id !== 'illness')
  expectFail(noIllness)
})

test('an action may never change illness (vitals move only through complications)', () => {
  const raw = base()
  raw.actions[0].effects = [{ variable: 'illness', delta: -0.1, paramStatus: 'illustrative_needs_review' }]
  expectFail(raw)
})

test('a null probability must be not_sourced, and a number must be sourced', () => {
  const nullSourced = base()
  nullSourced.actions.find(a => a.id === 'give-antibiotics').complications[0].probability = { value: null, status: 'sourced', note: 'x' }
  expectFail(nullSourced)
  const numNotSourced = base()
  numNotSourced.actions.find(a => a.id === 'give-antibiotics').complications[0].probability = { value: 0.1, status: 'not_sourced', note: 'x' }
  expectFail(numNotSourced)
})

test('correct (preferred) answers never change vitals', () => {
  let run = createRun(ehecHus, 7)
  const start = stateOf(run).vars.illness
  for (const id of ehecHus.preferredPath) {
    run = step(run, id)
    assert.equal(stateOf(run).vars.illness, start)
    assert.deepEqual(vitalsFor(ehecHus, stateOf(run).vars.illness), vitalsFor(ehecHus, start))
  }
})

test('decision log is append-only and frozen', () => {
  let run = createRun(ehecHus, 3)
  run = step(run, 'history-exposure')
  const snapshot = JSON.stringify(run.log)
  const next = step(run, 'exam-hydration')
  assert.equal(JSON.stringify(run.log), snapshot)
  assert.equal(next.log.length, run.log.length + 1)
  assert.ok(Object.isFrozen(next.log))
  assert.throws(() => { next.log.push({}) })
})

test('rewind keeps history and replays the earlier state', () => {
  let run = createRun(ehecHus, 5)
  run = step(run, 'history-exposure')
  run = step(run, 'exam-hydration')
  run = step(run, 'give-antibiotics')
  const before = stateOf(run)
  run = rewind(run, 1)
  assert.deepEqual(activeSteps(run), ['history-exposure'])
  assert.equal(run.log.length, 4)
  assert.equal(stateOf(run).risks.length, 0)
  run = step(run, 'iv-fluids-monitor')
  assert.deepEqual(activeSteps(run), ['history-exposure', 'iv-fluids-monitor'])
  assert.notDeepEqual(stateOf(run).risks, before.risks)
  assert.throws(() => rewind(run, 5))
})

test('same seed gives the same state; a sourced probability is drawn from the seed', () => {
  const raw = base()
  raw.actions.find(a => a.id === 'give-antibiotics').complications[0].probability = { value: 0.5, status: 'sourced', note: 'test value' }
  raw.actions.find(a => a.id === 'give-antibiotics').complications[0].effects = [{ variable: 'kidneyRisk', delta: 0.4, paramStatus: 'illustrative_needs_review' }]
  const c = parseCase(raw)
  const one = step(createRun(c, 11), 'give-antibiotics')
  assert.deepEqual(stateOf(one), stateOf(step(createRun(c, 11), 'give-antibiotics')))
  const outcomes = new Set()
  for (let seed = 0; seed < 40; seed++) outcomes.add(stateOf(step(createRun(c, seed), 'give-antibiotics')).fired.length)
  assert.ok(outcomes.size === 2, 'seeds should produce both fired and not-fired results')
})

test('a risky path raises the risk and says the outcome is not simulated', () => {
  let run = createRun(ehecHus, 9)
  run = step(run, 'history-exposure')
  run = step(run, 'give-loperamide')
  const res = compareWithPreferred(run)
  assert.equal(res.outcome.kind, 'not_simulated')
  assert.deepEqual(res.offPath, ['give-loperamide'])
  assert.equal(res.risksRaised[0].id, 'megacolon-risk-raised')
  assert.match(res.outcome.text, /not simulated/)
})

test('comparison returns one preferred path and a good outcome when it is followed', () => {
  let run = createRun(ehecHus, 9)
  for (const id of ehecHus.preferredPath) run = step(run, id)
  const res = compareWithPreferred(run)
  assert.deepEqual(res.preferredPath, ehecHus.preferredPath)
  assert.deepEqual(res.missing, [])
  assert.equal(res.outcome.kind, 'good')
  assert.equal(res.outcome.text, ehecHus.outcomes.good)
})

test('classic cases are untouched: the 11 roster cases in lib/cases.js still load', () => {
  assert.equal(CASES.length, 11)
  assert.ok(CASES.some(c => c.id === 'ehec-hus'))
})
