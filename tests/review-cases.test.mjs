import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {
  normalize, parsePages, buildPageIndex, keyTerms, matchTerms, checkCitation,
  reviewCase, reviewAll, renderHtml, renderMarkdown, loadBook, DEFAULT_BOOK_PATH,
} from '../scripts/review-cases.mjs'
import { CAUSAL_CASES } from '../src/cases/causal/index.js'
import { ehecHus } from '../src/cases/causal/ehec-hus.js'
import { staphAureusAbscess } from '../src/cases/causal/staph-aureus-abscess.js'

const clone = () => structuredClone(ehecHus)

test('normalize drops accents, case and punctuation', () => {
  assert.equal(normalize('Méningo-coccemia, E. coli!'), 'meningo coccemia e coli')
})

test('parsePages reads single pages and ranges', () => {
  assert.deepEqual(parsePages('pp. 57-60 (case presentation)'), [57, 58, 59, 60])
  assert.deepEqual(parsePages('Infection and Immunity, p. 6'), [6])
  assert.deepEqual(parsePages('no page here'), [])
})

test('buildPageIndex maps each PDF page to its printed number (last bare integer line)', () => {
  const text = ['Intro words', '49', '\f', 'Some body text about cholera', 'more', '50', '\f', 'no number page'].join('\n')
  const idx = buildPageIndex(text)
  assert.equal(idx.pdfPageCount, 3)
  assert.ok(idx.byPrinted.get(49).includes('Intro words'))
  assert.ok(idx.byPrinted.get(50).includes('cholera'))
  assert.equal(idx.byPrinted.has(51), false)
})

test('keyTerms keeps distinctive words and drops common ones', () => {
  const terms = keyTerms('Shiga toxin producing E. coli causes hemorrhagic colitis in the child')
  assert.ok(terms.includes('shiga'))
  assert.ok(terms.includes('hemorrhagic'))
  assert.ok(!terms.includes('causes'))
})

test('matchTerms matches plurals and suffixes, and reports confidence', () => {
  const m = matchTerms('Mupirocin ointment decolonizes nasal carriers', ['Mupirocin is used to decolonize nasal carriers of Staphylococcus'])
  assert.equal(m.confidence, 0.8)
  const none = matchTerms('Vibrio cholerae toxin', ['Typhoid fever in Egypt'])
  assert.equal(none.confidence, 0)
  assert.equal(matchTerms('the and of', ['x']).confidence, null)
})

test('checkCitation: guideline and not-sourced records are not checked against the book', () => {
  const g = checkCitation({ source: 'CDC guidance', grade: 'guideline' }, 'anything', null)
  assert.equal(g.kind, 'guideline')
  const n = checkCitation({ source: 'DRAFT: source not yet attached', grade: 'not_sourced' }, 'anything', null)
  assert.equal(n.kind, 'not-sourced')
  assert.ok(n.problems.length > 0)
})

test('checkCitation: a textbook record without a page is an Issue-level problem', () => {
  const r = checkCitation({ source: 'Infection and Immunity (S5) Theoretical', grade: 'textbook_pointer' }, 'x', null)
  assert.equal(r.kind, 'book-no-page')
})

test('reviewCase flags an orphan state, an unreachable sign and a missing correct treatment', () => {
  const c = clone()
  c.variables.push({ id: 'ghost', label: 'Ghost', initial: 0, hidden: true })
  c.signs[0].visibleWhen = { variable: 'illness', atLeast: 0.99 }
  c.signs[0].visibleWhen.atLeast = 0.99
  c.variables[0].initial = 0.1
  c.preferredPath = c.preferredPath.filter(id => !c.actions.find(a => a.id === id && a.phase === 'treatment'))
  const r = reviewCase(c, null)
  const codes = r.caseFindings.map(f => f.code)
  assert.ok(codes.includes('orphan-variable'))
  assert.ok(codes.includes('sign-unreachable'))
  assert.ok(codes.includes('no-correct-treatment'))
})

test('reviewCase flags a debrief shared by two options in one step', () => {
  const c = structuredClone(staphAureusAbscess)
  const pair = c.actions.filter(a => a.phase === 'treatment')
  assert.ok(pair.length >= 2)
  pair[1].debrief = pair[0].debrief
  const r = reviewCase(c, null)
  const row = r.rows.find(x => x.id === pair[1].id)
  assert.ok(row.findings.some(f => f.code === 'debrief-shared'))
})

test('reviewCase marks a drug with no dose on the preferred path as needing a doctor', () => {
  const c = structuredClone(staphAureusAbscess)
  const t = c.actions.find(a => a.id === 'treatment-a')
  t.label = 'Ceftriaxone, route as given in the textbook'
  t.result = 'Ceftriaxone is a useful option.'
  const r = reviewCase(c, null)
  const row = r.rows.find(x => x.id === t.id)
  assert.ok(row.findings.some(f => f.code === 'drug-no-dose'))
  assert.ok(r.questions.some(q => q.text.includes('no dose')))
})

test('reviewAll returns one row per claim and no status outside the three chips', () => {
  const review = reviewAll(CAUSAL_CASES, null)
  assert.equal(review.cases.length, CAUSAL_CASES.length)
  for (const c of review.cases) for (const r of c.rows) assert.ok(['Verified-in-book', 'Needs doctor', 'Issue'].includes(r.status))
})

test('the HTML report has a decision box per row, a summary table and status chips', () => {
  const review = reviewAll(CAUSAL_CASES, null)
  const html = renderHtml(review)
  assert.ok(html.startsWith('<!doctype html>'))
  assert.ok(html.includes('Doctor decision'))
  assert.ok(html.includes('type="checkbox"'))
  assert.ok(html.includes('<h2>Summary</h2>'))
  assert.ok(html.includes('@media print'))
  assert.ok(html.includes('Needs doctor'))
  const md = renderMarkdown(review)
  assert.ok(md.includes('## Summary'))
  assert.ok(md.includes('Questions for the doctor'))
})

test('the case data has no row-level Issues when the textbook is available', { skip: !fs.existsSync(DEFAULT_BOOK_PATH) && 'textbook export not present' }, () => {
  const review = reviewAll(CAUSAL_CASES, loadBook())
  const issues = review.cases.flatMap(c => c.rows.filter(r => r.status === 'Issue').map(r => `${c.id}:${r.id}`))
  assert.deepEqual(issues, [])
})
