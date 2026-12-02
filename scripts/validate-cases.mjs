import fs from 'node:fs';
import assert from 'node:assert/strict';
const root = new URL('../', import.meta.url);
const read = async p => import('data:text/javascript;base64,' + Buffer.from(fs.readFileSync(new URL(p, root), 'utf8')).toString('base64'));
const { CASES } = await read('lib/cases.js');
const { CASE_EXAMS } = await read('lib/caseExams.js');
const { CASE_VISUALS } = await read('lib/caseVisuals.js');
// VG-01: 1-to-1 ID parity across all three case maps.
assert.deepEqual(Object.keys(CASE_EXAMS).sort(), CASES.map(c => c.id).sort(), 'CASE_EXAMS / CASES ID mismatch');
assert.deepEqual(Object.keys(CASE_VISUALS).sort(), CASES.map(c => c.id).sort(), 'CASE_VISUALS / CASES ID mismatch');
const BOUNDS = { hr: [20, 220], bpSys: [40, 260], bpDia: [20, 160], rr: [4, 60], temp: [30, 43], spo2: [50, 100] };
for (const c of CASES) {
  assert.equal(c.stages.length, 4, c.id + ': expected exactly 4 stages');
  for (const st of c.stages) {
    assert.ok(st.options.length >= 3, `${c.id}/${st.id}: expected >=3 options`);
    assert.equal(st.options.filter(o => o.correct).length, 1, `${c.id}/${st.id}: expected exactly 1 correct option`);
    for (const o of st.options) assert.ok(o.feedback && o.feedback.length > 0, `${c.id}/${st.id}/${o.id}: empty feedback`);
    assert.ok(st.explain, `${c.id}/${st.id}: empty explain`);
  }
  assert.ok(Array.isArray(c.pearls) && c.pearls.length >= 3, c.id + ': pearls must have >=3 items');
  assert.ok(c.outcome && c.outcomeLost, c.id + ': outcome / outcomeLost required');
  // VG-03: at least one structured primary citation per case.
  assert.ok(Array.isArray(c.citations) && c.citations.length >= 1, c.id + ': citations[] required');
  for (const cit of c.citations) for (const k of ['org', 'title', 'year', 'url']) assert.ok(cit[k], `${c.id}: citation missing ${k}`);
  // VG-02: machine-readable review metadata with a 24-month expiry.
  assert.ok(c.reviewMeta, c.id + ': reviewMeta required');
  for (const k of ['status', 'reviewers', 'reviewedAt', 'reviewDueAt']) assert.ok(k in c.reviewMeta, `${c.id}: reviewMeta.${k} required`);
  if (c.reviewMeta.status === 'clinician-reviewed') assert.ok(c.reviewMeta.reviewers.length >= 2, c.id + ': clinician-reviewed needs 2 reviewers');
  for (const set of ['vitalsInitial', 'vitalsRecovered', 'vitalsCritical']) {
    for (const [k, [lo, hi]] of Object.entries(BOUNDS)) {
      const v = c[set][k];
      assert.equal(typeof v, 'number', `${c.id}: ${set}.${k} must be numeric`);
      assert.ok(v >= lo && v <= hi, `${c.id}: ${set}.${k}=${v} outside plausible bounds ${lo}-${hi}`);
    }
  }
  if (c.presentation?.build === 'child') assert.equal(typeof c.presentation.ageYears, 'number', c.id + ': child cases need numeric ageYears');
}
console.log(`PASS: ${CASES.length} cases - ID parity, 4 stages x >=3 options x exactly 1 correct, pearls, outcomes, citations, reviewMeta, plausible vitals.`);
