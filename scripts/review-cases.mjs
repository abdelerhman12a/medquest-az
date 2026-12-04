// Review bot for the causal cases (src/cases/causal/*.js).
// It checks what a script can check, and writes a doctor-ready report. It does not decide that a
// clinical statement is right. Three outputs of its checks:
//   Verified-in-book  the cited textbook pages contain most of the key terms of the claim (text match only)
//   Needs doctor      the claim is not in the textbook, the number is not sourced, or a dose is missing
//   Issue             a data or logic problem the bot can see (broken citation, orphan state, copied debrief, ...)
// Checks: (a) source tags and book-page key terms, (b) internal consistency, (c) engine rules, (d) not_sourced
// and clinician-review items.
// Usage: npm run review                      (writes docs/REVIEW-REPORT.html and docs/REVIEW-REPORT.md)
//        REVIEW_BOOK_PATH=/path/book.txt npm run review
// The textbook is read from a text export outside the repo. It is not copied into the repo.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { CAUSAL_CASES } from '../src/cases/causal/index.js'

const HERE = path.dirname(fileURLToPath(import.meta.url))
export const REPO_ROOT = path.resolve(HERE, '..')
export const DEFAULT_BOOK_PATH = '/workspace/agent/refs/infection-immunity/book.txt'
export const HTML_PATH = path.join(REPO_ROOT, 'docs', 'REVIEW-REPORT.html')
export const MD_PATH = path.join(REPO_ROOT, 'docs', 'REVIEW-REPORT.md')
export const VERIFIED_THRESHOLD = 0.5
export const WEAK_THRESHOLD = 0.25
export const BOOK_SOURCE_PREFIX = 'Infection and Immunity'

// Fixes made to the case data in the review of 2026-12-03 (listed in the report for the doctor).
export const REVIEW_FIXES = [
  'ehec-hus: removed the hidden variable kidneyRisk. No effect or sign ever changed it, so it was an orphan state.',
]

const STOP = new Set(('about after again against also among another because been before being between both could during each '
  + 'either even every from have having here into just like more most much must never other over only other same should '
  + 'since some such than that their them then there these they this those through under until very were what when where '
  + 'which while whom whose will with within without would your patient patients case cases cause causes caused often '
  + 'include includes including given gives give given made make makes used using use may might can does done need needs '
  + 'textbook text book page pages table figure fig shows show shown sign signs start started once usually most cells '
  + 'disease infection clinical clinician guideline evidence risk risks treatment treatments test tests result results '
  + 'check checks still away first second third later early full note notes').split(/\s+/))

const DRUGS = ['ceftriaxone', 'cefotaxime', 'ceftazidime', 'cefepime', 'cephalexin', 'cefixime', 'amoxicillin', 'ampicillin',
  'penicillin', 'cloxacillin', 'piperacillin', 'vancomycin', 'azithromycin', 'erythromycin', 'clarithromycin', 'clindamycin',
  'metronidazole', 'ciprofloxacin', 'levofloxacin', 'doxycycline', 'tetracycline', 'rifampin', 'rifampicin', 'isoniazid',
  'pyrazinamide', 'ethambutol', 'streptomycin', 'gentamicin', 'amikacin', 'meropenem', 'fosfomycin', 'nitrofurantoin',
  'cotrimoxazole', 'trimethoprim', 'mupirocin', 'loperamide', 'dexamethasone', 'prednisolone', 'hydrocortisone', 'paracetamol',
  'acetaminophen', 'ringer', 'antitoxin', 'toxoid', 'immunoglobulin', 'chloramphenicol', 'diazepam', 'oral rehydration']
const DOSE_RE = /\d[\d.,]*\s*(mg|g|mcg|µg|μg|ug|units?|iu|ml|mmol|meq|%|mg\/kg|g\/kg|ml\/kg|vial|vials)\b/i
const ALLERGY_RESOLVE_RE = /\b(use|instead|alternative|reserve|for .* allerg)/i

// ---------- text helpers ----------

export function normalize(s) {
  return String(s)
    .normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[-‐-―]\s*\n\s*/g, '')
    .replace(/[^a-z0-9]+/g, ' ').trim()
}

// Page numbers cited in a text: "pp. 57-60", "p. 6", "printed pp. 62-68". Returns sorted unique ints.
export function parsePages(text) {
  const out = new Set()
  if (!text) return []
  const re = /\bpp?\.\s*(\d{1,3})(?:\s*[-–]\s*(\d{1,3}))?/gi
  let m
  while ((m = re.exec(text))) {
    const a = Number(m[1])
    const b = m[2] ? Number(m[2]) : a
    for (let p = Math.min(a, b); p <= Math.max(a, b) && p - a < 40; p++) out.add(p)
  }
  return [...out].sort((x, y) => x - y)
}

// The book text export separates PDF pages with form feeds. The printed page number is the last
// bare number on the page. Returns a Map printedNumber -> page text (raw), plus the PDF page count.
export function buildPageIndex(bookText) {
  const pdfPages = bookText.split('\f')
  const byPrinted = new Map()
  let mapped = 0
  for (const text of pdfPages) {
    const lines = text.split('\n').map(l => l.trim()).filter(Boolean)
    let printed = null
    for (let k = lines.length - 1; k >= Math.max(0, lines.length - 3); k--) {
      if (/^\d{1,3}$/.test(lines[k])) { printed = Number(lines[k]); break }
    }
    if (printed !== null && !byPrinted.has(printed)) {
      byPrinted.set(printed, text)
      mapped += 1
    }
  }
  return { byPrinted, pdfPageCount: pdfPages.length, mapped }
}

// Builds a token index for a set of printed pages, so a term can be looked up quickly.
function tokenIndex(pageTexts) {
  const tokens = new Set()
  for (const t of pageTexts) for (const w of normalize(t).split(' ')) if (w) tokens.add(w)
  const byPrefix = new Map()
  for (const w of tokens) {
    const k = w.slice(0, 4)
    if (!byPrefix.has(k)) byPrefix.set(k, [])
    byPrefix.get(k).push(w)
  }
  return { tokens, byPrefix }
}

// Key terms of a claim: distinctive words (5+ letters, not common words), unique, in order of appearance.
export function keyTerms(claim) {
  const seen = new Set()
  const out = []
  for (const w of normalize(claim).split(' ')) {
    if (w.length < 5 || STOP.has(w) || /^\d+$/.test(w) || seen.has(w)) continue
    seen.add(w)
    out.push(w)
  }
  return out
}

function termFound(term, idx) {
  if (idx.tokens.has(term)) return true
  const stem = term.replace(/(ations|ation|ings|ing|ies|ied|ed|es|s|ly)$/, '')
  if (stem.length < 4) return false
  const bucket = idx.byPrefix.get(stem.slice(0, 4)) || []
  return bucket.some(t => t.startsWith(stem))
}

// Fuzzy key-term match against the cited pages. confidence = matched / total, null when there are no terms.
export function matchTerms(claim, pageTexts) {
  const terms = keyTerms(claim)
  if (terms.length === 0) return { terms, found: [], missing: [], confidence: null }
  const idx = tokenIndex(pageTexts)
  const found = terms.filter(t => termFound(t, idx))
  const missing = terms.filter(t => !found.includes(t))
  return { terms, found, missing, confidence: found.length / terms.length }
}

// ---------- the book ----------

export function loadBook(bookPath = process.env.REVIEW_BOOK_PATH || DEFAULT_BOOK_PATH) {
  if (!fs.existsSync(bookPath)) return null
  const text = fs.readFileSync(bookPath, 'utf8')
  return { path: bookPath, ...buildPageIndex(text) }
}

// Resolves the cited pages of one provenance record and checks the claim against them.
export function checkCitation(prov, claim, book) {
  const result = { kind: 'no-source', pages: [], pagesFrom: null, confidence: null, found: [], missing: [], terms: [], problems: [] }
  if (!prov) return result
  if (!String(prov.source).startsWith(BOOK_SOURCE_PREFIX)) {
    result.kind = prov.grade === 'not_sourced' ? 'not-sourced' : 'guideline'
    if (prov.grade === 'not_sourced') result.problems.push('no source attached (draft or not sourced)')
    else result.problems.push('cited guideline is not in the textbook; check it against the guideline itself')
    return result
  }
  result.kind = 'book'
  const fromLocator = parsePages(prov.locator)
  const pages = fromLocator.length ? fromLocator : parsePages(prov.source)
  result.pagesFrom = fromLocator.length ? 'locator' : 'source'
  result.pages = pages
  if (pages.length === 0) {
    result.kind = 'book-no-page'
    result.problems.push('textbook source has no page number to check')
    return result
  }
  if (!book) {
    result.kind = 'book-unchecked'
    return result
  }
  const texts = []
  const unmapped = []
  for (const p of pages) {
    if (book.byPrinted.has(p)) texts.push(book.byPrinted.get(p))
    else unmapped.push(p)
  }
  if (texts.length === 0) {
    result.kind = 'book-page-missing'
    result.problems.push(`cited page(s) ${pages.join(', ')} are not in the textbook export`)
    return result
  }
  if (unmapped.length) result.problems.push(`page(s) ${unmapped.join(', ')} could not be found in the export`)
  const m = matchTerms(claim, texts)
  result.terms = m.terms
  result.found = m.found
  result.missing = m.missing
  result.confidence = m.confidence
  return result
}

// ---------- the drug and allergy checks ----------

export function drugsNamed(text) {
  const t = normalize(text)
  return DRUGS.filter(d => new RegExp(`\\b${d.replace(/ /g, ' ')}\\b`).test(t))
}

export function hasDoseWithUnit(text) {
  return DOSE_RE.test(String(text))
}

// ---------- the review of one case ----------

function stageOf(id) {
  return /-[a-z]$/.test(id) ? id.replace(/-[a-z]$/, '') : id
}

function isDiagnosisAction(a) {
  return /^(name-|diagnosis-)/.test(a.id)
}

function sourceUrlProblem(prov) {
  if (!prov || !prov.url) return null
  if (String(prov.source).startsWith(BOOK_SOURCE_PREFIX) && /who\.int/.test(prov.url)) {
    return 'this record links to a WHO page while its cited source is the textbook; check which source supports the claim'
  }
  return null
}

// Builds the rows (one per claim) for a case.
export function caseRows(c) {
  const rows = []
  for (const s of c.signs) rows.push({ kind: 'sign', id: s.id, label: s.label, claim: s.text, prov: s.provenance, region: s.region, ontology: s.ontology || null })
  for (const a of c.actions) rows.push({ kind: 'action', id: a.id, label: a.label, claim: a.debrief, prov: a.provenance, phase: a.phase, commits: a.commits, preferred: c.preferredPath.includes(a.id) })
  for (const a of c.actions) for (const k of a.complications) {
    rows.push({ kind: 'complication', id: k.id, label: k.label, claim: k.text, prov: k.provenance, probability: k.probability, parent: a.id })
  }
  rows.push({ kind: 'outcome', id: 'outcome-good', label: 'Good outcome', claim: c.outcomes.good, prov: null })
  rows.push({ kind: 'outcome', id: 'outcome-poor', label: 'Poor outcome', claim: c.outcomes.poor, prov: null })
  c.pearls.forEach((p, i) => rows.push({ kind: 'pearl', id: `pearl-${i + 1}`, label: `Teaching point ${i + 1}`, claim: p, prov: null }))
  return rows
}

// Checks one case. Returns { id, title, reviewStatus, rows, caseFindings, questions, counts }.
export function reviewCase(c, book) {
  const rows = caseRows(c)
  const caseFindings = []
  const questions = []
  const addCase = (sev, code, text) => caseFindings.push({ sev, code, text })

  // (a) source tags and key terms, per row
  for (const row of rows) {
    row.findings = []
    row.citation = checkCitation(row.prov, row.claim, book)
    const cit = row.citation
    if (row.kind === 'outcome' || row.kind === 'pearl') {
      row.findings.push({ sev: 'doctor', code: 'no-source-tag', text: 'no source tag on this text' })
    }
    for (const p of cit.problems) {
      const sev = /no page number/.test(p) ? 'issue' : 'doctor'
      row.findings.push({ sev, code: 'citation', text: p })
    }
    if (cit.kind === 'book' && cit.confidence !== null && cit.terms.length >= 4 && cit.confidence < WEAK_THRESHOLD) {
      row.findings.push({ sev: 'doctor', code: 'citation-weak', text: `cited pages may not contain the key terms (${cit.found.length} of ${cit.terms.length}); check the page reference` })
    } else if (cit.kind === 'book' && cit.confidence !== null && cit.confidence < VERIFIED_THRESHOLD) {
      row.findings.push({ sev: 'doctor', code: 'citation-partial', text: `only part of the key terms found on the cited pages (${cit.found.length} of ${cit.terms.length})` })
    }
    const urlProblem = sourceUrlProblem(row.prov)
    if (urlProblem) row.findings.push({ sev: 'doctor', code: 'url-mismatch', text: urlProblem })
    if (row.prov && row.prov.grade === 'guideline') row.findings.push({ sev: 'doctor', code: 'guideline', text: 'guideline claim, not in the textbook' })
    if (row.prov && row.prov.grade === 'not_sourced') row.findings.push({ sev: 'doctor', code: 'not-sourced', text: 'not sourced' })
    if (row.kind === 'complication' && row.probability.value === null) {
      row.findings.push({ sev: 'doctor', code: 'not-sourced-number', text: 'risk raised with no number (not sourced); the outcome is not simulated' })
    }
    if (row.kind === 'complication' && row.probability.value !== null) {
      if (!(row.probability.value >= 0 && row.probability.value <= 1)) row.findings.push({ sev: 'issue', code: 'probability-range', text: `probability ${row.probability.value} is outside 0-1` })
    }
    if (row.kind === 'complication' && row.probability.value === null) {
      // a null probability is allowed only with a note (checked in the schema). Nothing more to check.
    }
    if (/allerg/i.test(row.claim + ' ' + (row.label || '')) && !ALLERGY_RESOLVE_RE.test(row.claim + ' ' + (row.label || ''))) {
      row.findings.push({ sev: 'issue', code: 'allergy-logic', text: 'allergy is mentioned but no alternative is given' })
    }
  }

  // (b) internal consistency
  const varIds = new Set(c.variables.map(v => v.id))
  const effectsOn = new Set()
  for (const a of c.actions) {
    a.effects.forEach(e => effectsOn.add(e.variable))
    a.complications.forEach(k => k.effects.forEach(e => effectsOn.add(e.variable)))
  }
  const positiveOn = new Set()
  for (const a of c.actions) {
    a.effects.forEach(e => { if (e.delta > 0) positiveOn.add(e.variable) })
    a.complications.forEach(k => k.effects.forEach(e => { if (e.delta > 0) positiveOn.add(e.variable) }))
  }
  const signVars = new Set(c.signs.map(s => s.visibleWhen.variable))
  for (const v of c.variables) {
    if (v.id === 'illness') continue
    if (!effectsOn.has(v.id) && !signVars.has(v.id)) {
      addCase('issue', 'orphan-variable', `state "${v.id}" is never changed by any action or complication and no sign uses it (orphan state)`)
    }
  }
  for (const s of c.signs) {
    const v = c.variables.find(x => x.id === s.visibleWhen.variable)
    if (!v) { addCase('issue', 'sign-variable', `sign ${s.id} uses unknown variable ${s.visibleWhen.variable}`); continue }
    const reachable = v.initial >= s.visibleWhen.atLeast || positiveOn.has(v.id)
    if (!reachable) addCase('issue', 'sign-unreachable', `sign ${s.id} needs ${v.id} >= ${s.visibleWhen.atLeast} but ${v.id} starts at ${v.initial} and nothing raises it`)
  }
  for (const a of c.actions) {
    for (const e of a.effects) if (!varIds.has(e.variable)) addCase('issue', 'effect-variable', `${a.id}: unknown variable ${e.variable}`)
    if (a.phase === 'treatment') {
      const named = drugsNamed(a.label + ' ' + a.result)
      const dosed = hasDoseWithUnit(a.label + ' ' + a.result)
      if (named.length && !dosed && c.preferredPath.includes(a.id)) {
        const r = rows.find(x => x.kind === 'action' && x.id === a.id)
        r.findings.push({ sev: 'doctor', code: 'drug-no-dose', text: `drug named (${named.join(', ')}) with no dose and unit in the case` })
        questions.push({ caseId: c.id, text: `${c.title}: the preferred treatment ("${a.label.slice(0, 70)}") names ${named.join(', ')} but gives no dose, route or duration. What should the learner see?` })
      }
      if (named.length && dosed) {
        // A number with a unit is present. The unit check passed.
      }
    }
  }
  const pathPhases = new Set(c.preferredPath.map(id => c.actions.find(a => a.id === id)?.phase))
  for (const phase of ['history', 'exam', 'test', 'treatment']) {
    const exists = c.actions.some(a => a.phase === phase)
    if (exists && !pathPhases.has(phase)) addCase('issue', 'path-phase', `the preferred path has no ${phase} step`)
  }

  // (c) engine-level rules
  const pref = c.preferredPath.map(id => c.actions.find(a => a.id === id)).filter(Boolean)
  const prefTreatment = pref.filter(a => a.phase === 'treatment' && a.commits)
  if (prefTreatment.length === 0) addCase('issue', 'no-correct-treatment', 'the preferred path has no committing treatment, so the case cannot reach a correct treatment path')
  const diagnoses = c.actions.filter(isDiagnosisAction)
  if (diagnoses.length && !pref.some(isDiagnosisAction)) addCase('issue', 'no-correct-diagnosis', 'the preferred path has no diagnosis step, so no diagnosis links to the correct treatment')
  const wrongCommit = c.actions.filter(a => a.commits && a.phase === 'treatment' && !c.preferredPath.includes(a.id))
  const dangerous = wrongCommit.filter(a => a.complications.length > 0)
  if (wrongCommit.length && dangerous.length === 0) {
    addCase('issue', 'no-dangerous-error', 'no wrong treatment carries a complication, so the dangerous errors are not defined')
    questions.push({ caseId: c.id, text: c.title + ': no wrong treatment has a complication, so the dangerous errors are not defined. Which wrong choice is dangerous, what happens, and what is its source?' })
  }
  // Outcomes
  const numericRisk = c.actions.flatMap(a => a.complications).some(k => k.probability.value !== null && k.probability.value > 0)
  if (!numericRisk) {
    addCase('doctor', 'poor-outcome-unreachable', 'no complication has a sourced probability, so the poor outcome text can never be shown; wrong choices show "not simulated"')
  }
  // Duplicated debriefs inside one stage (corrective feedback for a wrong choice must not be the stage text)
  const byStage = new Map()
  for (const a of c.actions) {
    const key = `${a.phase}|${stageOf(a.id)}`
    if (!byStage.has(key)) byStage.set(key, [])
    byStage.get(key).push(a)
  }
  for (const group of byStage.values()) {
    if (group.length < 2) continue
    const counts = new Map()
    for (const a of group) counts.set(a.debrief, (counts.get(a.debrief) || 0) + 1)
    for (const a of group) {
      if (counts.get(a.debrief) > 1) {
        const r = rows.find(x => x.kind === 'action' && x.id === a.id)
        r.findings.push({ sev: 'issue', code: 'debrief-shared', text: `the debrief is the same text as ${counts.get(a.debrief) - 1} other option(s) in this step, so a wrong choice gets no corrective feedback of its own` })
      }
    }
  }

  // (d) items with not_sourced / clinician-review tags
  for (const t of c.numberTags) {
    addCase('doctor', 'number-tag', `numbers at "${t.path}" are ${t.status.replace(/_/g, ' ')}: ${t.note}`)
  }
  if (c.reviewStatus !== 'reviewed') addCase('doctor', 'review-status', `case review status is "${c.reviewStatus}"`)
  if (c.references.length === 0) addCase('doctor', 'no-references', 'no primary-guideline reference is attached to this case')
  const hasDraftSource = rows.some(r => r.prov && /DRAFT/.test(r.prov.source))
  if (hasDraftSource) addCase('doctor', 'draft-source', 'some records say "DRAFT: source not yet attached"')

  // counts and the row status
  for (const row of rows) {
    const hasIssue = row.findings.some(f => f.sev === 'issue')
    const needsDoctor = row.findings.some(f => f.sev === 'doctor')
    const verified = row.citation && row.citation.kind === 'book' && row.citation.confidence !== null && row.citation.confidence >= VERIFIED_THRESHOLD
    row.status = hasIssue ? 'Issue' : (verified && !needsDoctor ? 'Verified-in-book' : 'Needs doctor')
    if (!verified && !hasIssue && row.status === 'Needs doctor' && row.findings.length === 0) {
      row.findings.push({ sev: 'doctor', code: 'not-verified', text: 'not checked against the book' })
    }
  }
  const counts = { 'Verified-in-book': 0, 'Needs doctor': 0, Issue: 0 }
  for (const r of rows) counts[r.status] += 1
  const caseIssues = caseFindings.filter(f => f.sev === 'issue').length
  const caseDoctor = caseFindings.filter(f => f.sev === 'doctor').length
  counts.caseIssues = caseIssues
  counts.caseDoctor = caseDoctor
  return { id: c.id, title: c.title, reviewStatus: c.reviewStatus, organism: c.organism, rows, caseFindings, questions, counts }
}

export function reviewAll(cases = CAUSAL_CASES, book = loadBook()) {
  const results = cases.map(c => reviewCase(c, book))
  const totals = { rows: 0, 'Verified-in-book': 0, 'Needs doctor': 0, Issue: 0, caseIssues: 0 }
  for (const r of results) {
    totals.rows += r.rows.length
    for (const k of ['Verified-in-book', 'Needs doctor', 'Issue']) totals[k] += r.counts[k]
    totals.caseIssues += r.counts.caseIssues
  }
  return { generatedAt: new Date().toISOString().slice(0, 10), book: book ? { pdfPages: book.pdfPageCount, mapped: book.mapped } : null, cases: results, totals, fixes: REVIEW_FIXES }
}

// ---------- rendering ----------

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function pct(x) { return x === null || x === undefined ? '-' : `${Math.round(x * 100)}%` }

function citeText(row) {
  const c = row.citation
  if (!row.prov) return 'none attached'
  const grade = row.prov.grade.replace(/_/g, ' ')
  if (c.kind === 'book') return `textbook, pp. ${c.pages.join(', ')} (${c.pagesFrom})`
  return `${grade}: ${row.prov.source.slice(0, 80)}`
}

function ontologyText(row) {
  if (row.kind !== 'sign') return '-'
  if (!row.ontology) return 'not checked'
  const ids = row.ontology.hpo.length ? row.ontology.hpo.join(', ') : 'no HPO term'
  return `${row.ontology.match}: ${ids}`.replace(/\|/g, '/')
}

function chipClass(status) {
  return status === 'Verified-in-book' ? 'ok' : status === 'Issue' ? 'bad' : 'warn'
}

export function topQuestions(review) {
  const out = []
  const issues = review.cases.flatMap(c => c.rows.filter(r => r.status === 'Issue').map(r => ({ caseTitle: c.title, label: r.label, finding: r.findings.filter(f => f.sev === 'issue').map(f => f.text).join('; ') })))
  for (const c of review.cases) for (const q of c.questions) out.push(q.text)
  const poorCount = review.cases.filter(c => c.caseFindings.some(f => f.code === 'poor-outcome-unreachable')).length
  if (poorCount) out.unshift(poorCount + ' cases: no complication has a sourced number, so the poor outcome text never shows (wrong choices show "not simulated"). Keep "not simulated", or add sourced numbers for any risk?')
  const dedup = [...new Set(out)]
  return { questions: dedup, issues }
}

export function renderMarkdown(review) {
  const L = []
  const t = review.totals
  L.push('# MedSim Quest - review bot report for the doctor')
  L.push('')
  L.push(`Generated ${review.generatedAt}. Checks ${review.cases.length} causal cases (${t.rows} rows).`)
  L.push('')
  L.push('This report is produced by a script. It checks sources, page text, consistency and engine rules. It does not decide that a clinical statement is right: that is the doctor\'s job. Every row has a doctor decision box.')
  L.push('')
  L.push('## Summary')
  L.push('')
  L.push('| Case | Rows | Verified-in-book | Needs doctor | Issue | Case-level issues |')
  L.push('|---|---|---|---|---|---|')
  for (const c of review.cases) L.push(`| ${c.title} (${c.id}) | ${c.rows.length} | ${c.counts['Verified-in-book']} | ${c.counts['Needs doctor']} | ${c.counts.Issue} | ${c.counts.caseIssues} |`)
  L.push(`| **Total** | **${t.rows}** | **${t['Verified-in-book']}** | **${t['Needs doctor']}** | **${t.Issue}** | **${t.caseIssues}** |`)
  L.push('')
  L.push('Status meaning: **Verified-in-book** = the cited textbook pages contain most of the key terms (a text match, not a clinical check). **Needs doctor** = not in the textbook, not sourced, dose missing or only partly matched. **Issue** = a data or logic problem the bot can see.')
  L.push('')
  L.push('## Questions for the doctor')
  L.push('')
  const { questions } = topQuestions(review)
  questions.slice(0, 30).forEach((q, i) => L.push(`${i + 1}. ${q} Doctor decision: [ ] agree [ ] change [ ] comment`))
  L.push('')
  L.push('## Data fixes made in this review')
  L.push('')
  if (review.fixes.length === 0) L.push('None.')
  for (const f of review.fixes) L.push(`- ${f}`)
  L.push('')
  for (const c of review.cases) {
    L.push(`## ${c.title} (${c.id})`)
    L.push('')
    L.push(`Organism: ${c.organism}. Case review status: ${c.reviewStatus}. Chips: ${c.counts['Verified-in-book']} verified, ${c.counts['Needs doctor']} need doctor, ${c.counts.Issue} issue.`)
    L.push('')
    if (c.caseFindings.length) {
      L.push('Case-level checks:')
      L.push('')
      for (const f of c.caseFindings) L.push(`- [${f.sev === 'issue' ? 'Issue' : 'Needs doctor'}] ${f.text}`)
      L.push('')
    }
    L.push('| # | Item | Claim | Source and pages | Key terms found | HPO cross-check | Status | Findings | Doctor decision |')
    L.push('|---|---|---|---|---|---|---|---|---|')
    c.rows.forEach((r, i) => {
      const terms = r.citation.terms && r.citation.terms.length ? `${r.citation.found.length}/${r.citation.terms.length} (${pct(r.citation.confidence)})` : '-'
      const findings = r.findings.map(f => f.text).join('; ') || '-'
      L.push(`| ${i + 1} | ${String(r.label).replace(/\|/g, '/')} (${r.id}) | ${String(r.claim).replace(/\|/g, '/')} | ${citeText(r).replace(/\|/g, '/')} | ${terms} | ${ontologyText(r)} | ${r.status} | ${findings.replace(/\|/g, '/')} | [ ] agree [ ] change [ ] comment |`)
    })
    L.push('')
  }
  return L.join('\n') + '\n'
}

export function renderHtml(review) {
  const t = review.totals
  const css = `
  body{font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;margin:0;padding:12px;color:#1a1a1a;background:#fafafa;line-height:1.4;font-size:15px}
  h1{font-size:1.5em;margin:.2em 0} h2{font-size:1.25em;border-bottom:2px solid #ccc;padding-bottom:4px;margin-top:28px} h3{font-size:1.05em}
  table{border-collapse:collapse;width:100%;background:#fff;font-size:13px}
  th,td{border:1px solid #ccc;padding:6px;vertical-align:top;text-align:left}
  th{background:#eee}
  .wrap{overflow-x:auto}
  .chip{display:inline-block;padding:2px 8px;border-radius:12px;font-weight:600;color:#fff;font-size:12px;white-space:nowrap}
  .chip.ok{background:#1b7f3b} .chip.warn{background:#b26a00} .chip.bad{background:#b00020}
  .box{display:inline-block;margin-right:8px;white-space:nowrap} input[type=checkbox]{transform:scale(1.2);margin-right:3px}
  .small{font-size:12px;color:#444} .note{background:#fff8e1;border:1px solid #e6c200;padding:8px;border-radius:6px}
  ol li{margin-bottom:6px}
  @media (max-width:640px){
    body{padding:8px} table,thead,tbody,tr,td,th{display:block;width:100%}
    thead{display:none} tr{border:1px solid #bbb;margin-bottom:10px;border-radius:6px;background:#fff;padding:4px}
    td{border:none;border-bottom:1px solid #eee;padding:5px 4px}
    td::before{content:attr(data-label);display:block;font-weight:600;font-size:11px;color:#555;text-transform:uppercase}
  }
  @media print{ body{background:#fff;font-size:11px} .wrap{overflow:visible} tr{page-break-inside:avoid} h2{page-break-before:auto} .box input{-webkit-print-color-adjust:exact} a{color:#000} }
  `
  const parts = []
  parts.push('<!doctype html><html lang="en"><head><meta charset="utf-8">')
  parts.push('<meta name="viewport" content="width=device-width, initial-scale=1">')
  parts.push('<title>MedSim Quest - review report for the doctor</title>')
  parts.push(`<style>${css}</style></head><body>`)
  parts.push('<h1>MedSim Quest - review report for the doctor</h1>')
  parts.push(`<p class="small">Generated ${esc(review.generatedAt)}. Educational content only, not for real patients. Clinician review has not been done yet.</p>`)
  parts.push('<div class="note"><b>How to read this.</b> A script checked every case against the textbook pages it cites and checked the case logic. It does not decide that a clinical statement is right. The status chips say what the script could confirm. Please tick a decision for each row.</div>')
  parts.push('<p><span class="chip ok">Verified-in-book</span> the cited textbook pages contain most of the key terms (text match only) &nbsp; <span class="chip warn">Needs doctor</span> not in the textbook, not sourced, no dose, or partly matched &nbsp; <span class="chip bad">Issue</span> a data or logic problem</p>')

  parts.push('<h2>Summary</h2><div class="wrap"><table><thead><tr><th>Case</th><th>Rows</th><th>Verified-in-book</th><th>Needs doctor</th><th>Issue</th><th>Case-level issues</th></tr></thead><tbody>')
  for (const c of review.cases) {
    parts.push(`<tr><td data-label="Case"><a href="#case-${esc(c.id)}">${esc(c.title)}</a><br><span class="small">${esc(c.id)}</span></td><td data-label="Rows">${c.rows.length}</td><td data-label="Verified">${c.counts['Verified-in-book']}</td><td data-label="Needs doctor">${c.counts['Needs doctor']}</td><td data-label="Issue">${c.counts.Issue}</td><td data-label="Case issues">${c.counts.caseIssues}</td></tr>`)
  }
  parts.push(`<tr><th>Total</th><th>${t.rows}</th><th>${t['Verified-in-book']}</th><th>${t['Needs doctor']}</th><th>${t.Issue}</th><th>${t.caseIssues}</th></tr>`)
  parts.push('</tbody></table></div>')

  parts.push('<h2>Questions for the doctor</h2><ol>')
  const { questions } = topQuestions(review)
  for (const q of questions.slice(0, 30)) parts.push(`<li>${esc(q)} <span class="box"><label><input type="checkbox"> agree</label></span><span class="box"><label><input type="checkbox"> change</label></span><span class="box"><label><input type="checkbox"> comment</label></span></li>`)
  parts.push('</ol>')

  parts.push('<h2>Data fixes made in this review</h2><ul>')
  if (review.fixes.length === 0) parts.push('<li>None.</li>')
  for (const f of review.fixes) parts.push(`<li>${esc(f)}</li>`)
  parts.push('</ul>')

  for (const c of review.cases) {
    parts.push(`<h2 id="case-${esc(c.id)}">${esc(c.title)} <span class="small">(${esc(c.id)})</span></h2>`)
    parts.push(`<p class="small">Organism: ${esc(c.organism)}. Case review status: ${esc(c.reviewStatus)}. <span class="chip ok">${c.counts['Verified-in-book']} verified</span> <span class="chip warn">${c.counts['Needs doctor']} need doctor</span> <span class="chip bad">${c.counts.Issue} issue</span></p>`)
    if (c.caseFindings.length) {
      parts.push('<h3>Case-level checks</h3><ul>')
      for (const f of c.caseFindings) parts.push(`<li><span class="chip ${f.sev === 'issue' ? 'bad' : 'warn'}">${f.sev === 'issue' ? 'Issue' : 'Needs doctor'}</span> ${esc(f.text)}</li>`)
      parts.push('</ul>')
    }
    parts.push('<div class="wrap"><table><thead><tr><th>#</th><th>Item and claim</th><th>Source and pages</th><th>Key terms</th><th>Status and findings</th><th>Doctor decision</th></tr></thead><tbody>')
    c.rows.forEach((r, i) => {
      const terms = r.citation.terms && r.citation.terms.length ? `${r.citation.found.length} of ${r.citation.terms.length} (${pct(r.citation.confidence)})` : '-'
      const findings = r.findings.length ? r.findings.map(f => `${f.sev === 'issue' ? '[Issue] ' : ''}${f.text}`).join('<br>') : '-'
      parts.push('<tr>')
      parts.push(`<td data-label="#">${i + 1}</td>`)
      parts.push(`<td data-label="Item and claim"><b>${esc(r.label)}</b> <span class="small">(${esc(r.kind)}, ${esc(r.id)})</span><br>${esc(r.claim)}</td>`)
      parts.push(`<td data-label="Source and pages">${esc(citeText(r))}</td>`)
      parts.push(`<td data-label="Key terms">${esc(terms)}${r.citation.missing && r.citation.missing.length ? `<br><span class="small">not found: ${esc(r.citation.missing.slice(0, 8).join(', '))}</span>` : ''}</td>`)
      parts.push(`<td data-label="Status"><span class="chip ${chipClass(r.status)}">${esc(r.status)}</span><br><span class="small">${findings}</span></td>`)
      parts.push('<td data-label="Doctor decision"><span class="box"><label><input type="checkbox"> agree</label></span><span class="box"><label><input type="checkbox"> change</label></span><span class="box"><label><input type="checkbox"> comment</label></span></td>')
      parts.push('</tr>')
    })
    parts.push('</tbody></table></div>')
  }
  parts.push('<p class="small">Method: key terms are the distinctive words of each claim (five letters or more, common words left out), matched loosely (plural and suffix forms count) against the printed pages the record cites. The textbook pages were read from the team\'s text copy. Guideline URLs were not opened by the script.</p>')
  parts.push('</body></html>')
  return parts.join('\n') + '\n'
}

// ---------- main ----------

const isMain = process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url
if (isMain) {
  const review = reviewAll()
  if (!review.book) console.warn('Textbook export not found: the book checks are skipped (rows show "not checked against the book").')
  fs.mkdirSync(path.dirname(HTML_PATH), { recursive: true })
  fs.writeFileSync(HTML_PATH, renderHtml(review))
  fs.writeFileSync(MD_PATH, renderMarkdown(review))
  const t = review.totals
  console.log(`Review: ${review.cases.length} cases, ${t.rows} rows. Verified-in-book ${t['Verified-in-book']}, Needs doctor ${t['Needs doctor']}, Issue ${t.Issue}, case-level issues ${t.caseIssues}.`)
  console.log(`Wrote ${path.relative(REPO_ROOT, HTML_PATH)} and ${path.relative(REPO_ROOT, MD_PATH)}.`)
}
