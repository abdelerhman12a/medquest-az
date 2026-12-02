// Untagged-number check: every number in every causal case must carry a label, and no label may be stale.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { checkAll, numberSites, covers, normPath } from '../scripts/validate-numbers.mjs'

test('every causal case passes the number check', () => {
  const report = checkAll()
  assert.equal(report.length, 12)
  for (const r of report) {
    assert.deepEqual(r.untagged.map(u => `${u.path}: ${u.numbers.join(',')}`), [], `${r.id} has untagged numbers`)
    assert.deepEqual(r.stale, [], `${r.id} has stale numberTags`)
  }
})

test('a bare number in narrative text is reported as untagged', () => {
  const fake = { id: 'fake', vignette: 'A 4-year-old child has fever.', vitals: {}, variables: [], actions: [], outcomes: { good: 'ok', poor: 'bad' }, pearls: ['no digits here'], numberTags: [] }
  const r = numberSites(fake)
  assert.equal(r.untagged.length, 1)
  assert.equal(r.untagged[0].path, 'vignette')
  assert.deepEqual(r.untagged[0].numbers, ['4'])
})

test('a numberTags entry covers its block and is reported stale when nothing matches', () => {
  const fake = { id: 'fake', vignette: 'A 4-year-old child has fever.', vitals: {}, variables: [], actions: [], outcomes: { good: 'ok', poor: 'bad' }, pearls: ['no digits'],
    numberTags: [{ path: 'vignette', status: 'illustrative_needs_review', note: 'illustrative' }, { path: 'pearls', status: 'illustrative_needs_review', note: 'unused' }] }
  const r = numberSites(fake)
  assert.equal(r.untagged.length, 0)
  assert.deepEqual(r.stale, ['pearls'])
})

test('path matching: tags cover children, index segments match as wildcards', () => {
  assert.equal(normPath('actions.3.minutes'), 'actions.*.minutes')
  assert.equal(covers('vitals', 'vitals.initial.hr'), true)
  assert.equal(covers('actions.*', 'actions.0.result'), true)
  assert.equal(covers('vitals.initial', 'vitals.recovered.hr'), false)
  assert.equal(covers('vignette.x.y', 'vignette'), false)
})
