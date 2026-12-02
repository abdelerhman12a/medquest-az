// Stage 5 tests: every ported classic case is in the causal index, parses, has a valid
// preferred path, marks unsourced risks as not_sourced, and keeps illness changes inside complications.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { CAUSAL_CASES, CAUSAL_BY_ID } from '../src/cases/causal/index.js'
import { createRun, step, compareWithPreferred } from '../src/engine/run.js'

const PORTED = ['staph-aureus-abscess', 'strep-pharyngitis', 'meningococcemia', 'diphtheria', 'tetanus', 'upec-pyelonephritis', 'typhoid', 'cholera', 'pseudomonas-burn', 'tuberculosis']

test('all ten classic cases are in the causal index alongside EHEC and the forearm draft', () => {
  for (const id of PORTED) assert.ok(CAUSAL_BY_ID[id], `${id} is registered`)
  assert.ok(CAUSAL_BY_ID['ehec-hus'])
  assert.ok(CAUSAL_BY_ID['forearm-abscess'])
  assert.equal(CAUSAL_CASES.length, 12)
})

test('each ported case has a preferred path made of real actions', () => {
  for (const id of PORTED) {
    const c = CAUSAL_BY_ID[id]
    const ids = new Set(c.actions.map(a => a.id))
    assert.ok(c.preferredPath.length > 0, `${id} has a preferred path`)
    for (const p of c.preferredPath) assert.ok(ids.has(p), `${id}: ${p} is an action`)
  }
})

test('every ported case has a clinician review status and provenance on each rule', () => {
  for (const id of PORTED) {
    const c = CAUSAL_BY_ID[id]
    assert.equal(c.reviewStatus, 'needs_clinician_review')
    for (const s of c.signs) assert.equal(s.provenance.reviewStatus, 'needs_clinician_review')
    for (const a of c.actions) {
      assert.equal(a.provenance.reviewStatus, 'needs_clinician_review', `${id}/${a.id}`)
      for (const k of a.complications) assert.ok(k.provenance.source, `${id}/${k.id} has a source`)
    }
  }
})

test('no simulated risk carries a number without a source', () => {
  for (const c of CAUSAL_CASES) {
    for (const a of c.actions) {
      for (const k of a.complications) {
        if (k.probability.value === null) assert.equal(k.probability.status, 'not_sourced', `${c.id}/${k.id}`)
        else assert.equal(k.probability.status, 'sourced', `${c.id}/${k.id}`)
      }
    }
  }
})

test('the preferred path of a ported case scores as on path in a run', () => {
  const c = CAUSAL_BY_ID['tetanus']
  let run = createRun(c, 1)
  for (const id of c.preferredPath) run = step(run, id)
  const verdict = compareWithPreferred(run)
  assert.equal(verdict.missing.length, 0)
  assert.equal(verdict.offPath.length, 0)
})

test('treatment actions never change illness directly, only through complications', () => {
  for (const id of PORTED) {
    for (const a of CAUSAL_BY_ID[id].actions) assert.equal(a.effects.filter(e => e.variable === 'illness').length, 0, `${id}/${a.id}`)
  }
})
