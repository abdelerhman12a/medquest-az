// Every causal case carries a references list; each entry is a real https link with org, title and year.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { CAUSAL_CASES } from '../src/cases/causal/index.js'

test('every causal case has a references list (may be empty until checked)', () => {
  for (const c of CAUSAL_CASES) assert.ok(Array.isArray(c.references), `${c.id} has references`)
})

test('the ported classic cases with guideline references point to https links', () => {
  const withRefs = CAUSAL_CASES.filter(c => c.references.length > 0)
  assert.ok(withRefs.length >= 10, 'at least the ported classic cases carry references')
  for (const c of withRefs) {
    for (const r of c.references) {
      assert.match(r.url, /^https:\/\//, `${c.id}: ${r.url}`)
      assert.ok(r.org && r.title && r.year, `${c.id}: org, title and year`)
    }
  }
})
