// Stage 3 guardrail for bug f on the classic path. The classic game still reads two
// symptom sources (lib/caseVisuals.js for the body and lib/caseExams.js for the exam
// cues). This test keeps them from drifting apart until stage 5 ports the cases.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { CASE_VISUALS } from '../lib/caseVisuals.js'
import { CASE_EXAMS, EVIDENCE_TYPES } from '../lib/caseExams.js'

test('every classic case with a body picture also has exam cues, and the reverse', () => {
  const visuals = Object.keys(CASE_VISUALS).sort()
  const exams = Object.keys(CASE_EXAMS).sort()
  assert.deepEqual(exams, visuals)
})

test('every exam cue uses a known evidence type and has text', () => {
  for (const [id, ex] of Object.entries(CASE_EXAMS)) {
    assert.ok(Array.isArray(ex.cues) && ex.cues.length > 0, `${id} has no cues`)
    for (const cue of ex.cues) {
      assert.ok(cue.id && cue.text, `${id}: cue without text`)
      assert.ok(Object.keys(EVIDENCE_TYPES).includes(cue.source), `${id}: unknown evidence type ${cue.source}`)
    }
  }
})

test('every classic body picture names a focus region and a stated limit', () => {
  for (const [id, v] of Object.entries(CASE_VISUALS)) {
    assert.ok(v.focus, `${id}: no focus`)
    assert.ok(v.limit && v.limit.length > 0, `${id}: no stated limit`)
  }
})
