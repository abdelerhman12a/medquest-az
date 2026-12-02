// Untagged-number check for the causal cases (src/cases/causal/*.js).
// Every number in a case (digits in text, or a numeric value) must be covered by one of:
//   1. provenance: it sits in a record (action, complication, sign, variable) that cites a source
//      with a grade other than "not_sourced";
//   2. parameter status: it sits in an object with status and note (a probability or a tagged parameter);
//   3. numberTags: a case-level entry whose path covers it (vignette, vitals, outcomes, pearls, ...),
//      with status illustrative_needs_review or needs_clinician_review and a note saying why.
// A numberTags entry that covers no number in its case is stale and also fails.
// This checks that every number is labelled. It does not check that a label is clinically right.
// Usage: node scripts/validate-numbers.mjs            (exit 1 on untagged or stale numbers)
import { pathToFileURL } from 'node:url'
import { CAUSAL_CASES } from '../src/cases/causal/index.js'

const SKIP_KEYS = new Set(['id', 'provenance', 'references', 'numberTags', 'reviewStatus', 'status', 'paramStatus', 'grade', 'url', 'year'])
// A standalone number: not glued to a letter or digit, so "O157:H7", "Stx2" and "H7" are not counted.
const NUMBER = /(?<![A-Za-z0-9:.])\d+(?:[.,]\d+)?/g

// "vitals.recovered.hr" -> "vitals.recovered.hr"; "actions.0.minutes" -> "actions.*.minutes"
export function normPath(path) {
  return path.split('.').map(s => (/^\d+$/.test(s) ? '*' : s)).join('.')
}

// A tag path covers a site when every tag segment matches the site segment (a "*" matches any segment)
// and the tag is no longer than the site path, so "vitals" covers "vitals.initial.hr".
export function covers(tagPath, path) {
  const t = tagPath.split('.')
  const p = normPath(path).split('.')
  if (t.length > p.length) return false
  return t.every((seg, i) => seg === '*' || seg === p[i])
}

// Walks one case body and returns { tagged, untagged, stale } lists of number sites.
export function numberSites(caseObj) {
  const { id, numberTags = [], ...body } = caseObj
  const tagged = []
  const untagged = []
  const used = new Set()

  function leaf(path, value, ctx) {
    const numbers = typeof value === 'number' ? [String(value)] : (value.match(NUMBER) || [])
    if (numbers.length === 0) return
    const tag = numberTags.find(t => covers(t.path, path))
    if (tag) used.add(tag.path)
    let by = null
    if (ctx.provenanceOk) by = 'provenance'
    else if (ctx.paramOk) by = 'parameter status'
    else if (tag) by = 'numberTags'
    if (by) tagged.push({ path: normPath(path), numbers, by })
    else untagged.push({ path: normPath(path), numbers, text: typeof value === 'string' ? value.slice(0, 90) : String(value) })
  }

  function walk(node, path, ctx) {
    if (node === null || node === undefined) return
    if (typeof node === 'string' || typeof node === 'number') return leaf(path, node, ctx)
    if (Array.isArray(node)) return node.forEach((v, i) => walk(v, path + '.' + i, ctx))
    if (typeof node !== 'object') return
    const child = {
      provenanceOk: ctx.provenanceOk || Boolean(node.provenance && node.provenance.grade !== 'not_sourced'),
      paramOk: ctx.paramOk || ('status' in node && 'note' in node),
    }
    for (const [k, v] of Object.entries(node)) {
      if (SKIP_KEYS.has(k)) continue
      walk(v, path ? path + '.' + k : k, child)
    }
  }

  walk(body, '', { provenanceOk: false, paramOk: false })
  const stale = numberTags.filter(t => !used.has(t.path)).map(t => t.path)
  return { tagged, untagged, stale }
}

export function checkAll(cases = CAUSAL_CASES) {
  const report = []
  for (const c of cases) {
    const r = numberSites(c)
    report.push({ id: c.id, ...r })
  }
  return report
}

const isMain = process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url
if (isMain) {
  const report = checkAll()
  let untagged = 0
  let stale = 0
  let tagged = 0
  for (const r of report) {
    untagged += r.untagged.length
    stale += r.stale.length
    tagged += r.tagged.length
    for (const u of r.untagged) console.error(`  ${r.id} ${u.path}: ${u.numbers.join(', ')} in "${u.text}"`)
    for (const s of r.stale) console.error(`  ${r.id} stale numberTags entry: ${s}`)
  }
  if (untagged || stale) {
    console.error(`FAIL: ${untagged} untagged number site(s), ${stale} stale numberTags entr(y/ies).`)
    process.exit(1)
  }
  console.log(`PASS: ${report.length} causal cases, ${tagged} number sites labelled, none untagged, no stale tags.`)
}
