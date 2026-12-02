import fs from 'node:fs';
import assert from 'node:assert/strict';
const root = new URL('../', import.meta.url);
const read = async p => import('data:text/javascript;base64,' + Buffer.from(fs.readFileSync(new URL(p, root), 'utf8')).toString('base64'));
const { CASES } = await read('lib/cases.js');
const { CASE_EXAMS, EVIDENCE_TYPES } = await read('lib/caseExams.js');
const { CASE_VISUALS } = await read('lib/caseVisuals.js');
// VG-01: never hardcode the roster size - derive it from CASES.
assert.equal(Object.keys(CASE_EXAMS).length, CASES.length, 'CASE_EXAMS must have exactly one top-level entry per case');
assert.equal(Object.keys(CASE_VISUALS).length, CASES.length, 'CASE_VISUALS must have exactly one top-level entry per case');
assert.equal(new Set(CASES.map(c => c.id)).size, CASES.length, 'case IDs must be unique');
for (const c of CASES) {
  const a = CASE_EXAMS[c.id];
  assert.ok(a, 'Missing CASE_EXAMS ' + c.id);
  assert.ok(a.person, c.id + ': CASE_EXAMS entry must be a case adapter, not a nested case map');
  for (const k of ['person', 'site', 'inspection', 'examination', 'next', 'conflict', 'ref']) assert.ok(a[k], c.id + ': ' + k);
  assert.equal(a.cues.length, 3, c.id + ': expected 3 cues');
  assert.equal(new Set(a.cues.map(q => q.id)).size, 3, c.id + ': cue IDs must be unique');
  for (const q of a.cues) { assert.ok(EVIDENCE_TYPES[q.source], c.id + ': unknown evidence type'); assert.ok(q.text, c.id + ': empty cue text'); }
  assert.ok(CASE_VISUALS[c.id], 'Missing CASE_VISUALS ' + c.id);
  assert.ok(CASE_VISUALS[c.id].title, c.id + ': CASE_VISUALS entry must be a visual adapter, not a nested case map');
  for (const k of ['hr', 'bpSys', 'bpDia', 'rr', 'temp', 'spo2']) assert.equal(typeof c.vitalsInitial[k], 'number', c.id + ': vitalsInitial.' + k);
  if (c.id !== 'staph-aureus-abscess') assert.equal(a.render, null, 'Unsupported avatar ' + c.id);
}
assert.equal(CASE_EXAMS['staph-aureus-abscess'].render, 'abscess');
assert.match(CASE_EXAMS.meningococcemia.site, /Legs/);
assert.match(CASE_EXAMS.typhoid.site, /ABDOMEN/);
assert.match(CASE_EXAMS['upec-pyelonephritis'].person, /woman/);
assert.match(CASE_EXAMS['strep-pharyngitis'].person, /child/);
assert.match(CASE_EXAMS.diphtheria.person, /child/);
assert.equal(CASES.find(c => c.id === 'cholera').vitalsInitial.temp, 36.4);
console.log(`PASS: ${CASES.length} keyed adapters in CASE_EXAMS and CASE_VISUALS, ${CASES.length * 3} valid cues, ${CASES.length * 6} initial vital values, 1 renderer; demographic/site/afebrile-cholera safeguards.`);
