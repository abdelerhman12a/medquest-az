// Stage 1 unit tests: confirmed bugs (a)-(c) in the game engine and case data.
// Run with: npm test   (Node built-in test runner, no extra dependency)
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { startSession, answer, lossOutcome, publicCase } from '../lib/engine.js'
import { CASES, getCase } from '../lib/cases.js'

const DRUG_WORDS = /antibiot|loperamide|antimotil|antitoxin|fluid|ceftriax|penicillin|drug/i

function playCorrect(c, session, stages) {
  let s = session
  for (let i = 0; i < stages; i++) {
    const stage = c.stages[s.stageIndex]
    const good = stage.options.find(o => o.correct)
    s = answer(c, s, good.id).session
  }
  return s
}

// Bug (a): vitals must not move because an answer was correct before treatment.
test('(a) correct answers before treatment leave vitals unchanged, for every case', () => {
  for (const c of CASES) {
    let s = startSession(c)
    const before = { ...s.vitals }
    for (let i = 0; i < c.stages.length - 1; i++) {
      const good = c.stages[s.stageIndex].options.find(o => o.correct)
      s = answer(c, s, good.id).session
      assert.deepEqual(s.vitals, before, `${c.id}: vitals changed after correct answer in stage ${i}`)
    }
  }
})

test('(a) a correct answer still advances the stage and a wrong one costs a heart', () => {
  const c = getCase('ehec-hus')
  let s = startSession(c)
  const wrong = c.stages[0].options.find(o => !o.correct)
  const r1 = answer(c, s, wrong.id)
  assert.equal(r1.session.hearts, 2)
  assert.equal(r1.session.stageIndex, 0)
  const good = c.stages[0].options.find(o => o.correct)
  const r2 = answer(c, r1.session, good.id)
  assert.equal(r2.session.stageIndex, 1)
  assert.equal(r2.session.hearts, 2)
})

// Bug (b): SpO2 is computed, so every case must carry an initial value to display.
test('(b) every case has an initial SpO2 value and the client projection keeps it', () => {
  for (const c of CASES) {
    assert.equal(typeof c.vitalsInitial.spo2, 'number', `${c.id}: spo2 missing`)
    const pub = publicCase(c)
    assert.equal(pub.vitalsInitial.spo2, c.vitalsInitial.spo2)
  }
})

// The public projection must never leak which option is correct.
test('publicCase hides the correct flag on every option', () => {
  for (const c of CASES) {
    const pub = publicCase(c)
    for (const st of pub.stages) for (const o of st.options) assert.equal('correct' in o, false, `${c.id}: correct flag leaked`)
  }
})

// Bug (c): loss text must not name drugs the learner never chose.
test('(c) a loss in the first stage never mentions a drug', () => {
  const c = getCase('ehec-hus')
  let s = startSession(c)
  const wrong = c.stages[0].options.find(o => !o.correct).id
  let r
  for (let i = 0; i < 3; i++) r = answer(c, r ? r.session : s, wrong)
  assert.equal(r.session.state, 'lost')
  const text = lossOutcome(c, r.session)
  assert.ok(text.length > 0)
  assert.doesNotMatch(text, DRUG_WORDS, 'loss text names a drug in a case where none was given')
})

test('(c) EHEC loss names antibiotics only when antibiotics were chosen', () => {
  const c = getCase('ehec-hus')
  const base = playCorrect(c, startSession(c), 3) // reach the treatment stage
  const abx = c.stages[3].options.find(o => /antibiotic/i.test(o.text) && !o.correct).id
  let r = answer(c, base, abx)
  r = answer(c, r.session, abx)
  r = answer(c, r.session, abx)
  assert.equal(r.session.state, 'lost')
  assert.match(lossOutcome(c, r.session), /antibiotic/i)
  assert.doesNotMatch(lossOutcome(c, r.session), /loperamide/i)
})

test('(c) EHEC loss after loperamide only does not mention antibiotics', () => {
  const c = getCase('ehec-hus')
  const base = playCorrect(c, startSession(c), 3)
  const lop = c.stages[3].options.find(o => /loperamide/i.test(o.text)).id
  let r = answer(c, base, lop)
  r = answer(c, r.session, lop)
  r = answer(c, r.session, lop)
  assert.equal(r.session.state, 'lost')
  const text = lossOutcome(c, r.session)
  assert.match(text, /loperamide/i)
  assert.doesNotMatch(text, /antibiotic/i)
})

test('lossOutcome falls back to the base text for older saved sessions', () => {
  const c = getCase('ehec-hus')
  assert.equal(lossOutcome(c, { wrongChoices: undefined }), c.outcomeLost)
})
