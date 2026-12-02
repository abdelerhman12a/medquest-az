// Second case, a different shape: a single-decision surgical choice.
// DRAFT. No source is attached yet, so every provenance is not_sourced and
// no vitals are set (the engine then shows no vitals for this case).
// Do not show to players until a clinician has reviewed it.
import { parseCase } from '../../engine/schema.js'

const DRAFT = 'DRAFT: source not yet attached'
const prov = locator => ({ source: DRAFT, locator, grade: 'not_sourced', reviewStatus: 'draft' })
const notSourced = note => ({ value: null, status: 'not_sourced', note })

export const forearmAbscess = parseCase({
  id: 'forearm-abscess',
  title: 'Painful Swelling After a Scratch (draft)',
  vignette: 'A healthy adult notices a painful, red, swollen area on the forearm that began after a scratch 4 days ago. It has grown, and they report feeling feverish.',
  organism: 'Not set (draft)',
  reviewStatus: 'draft',
  variables: [
    { id: 'illness', label: 'Illness severity (drives vitals)', initial: 0.2, hidden: false },
    { id: 'abscess', label: 'Abscess burden', initial: 0.6, hidden: false },
  ],
  vitals: { initial: {}, recovered: {}, critical: {} },
  signs: [
    {
      id: 'forearm-swelling', label: 'Swollen, red forearm', region: 'arm',
      visibleWhen: { variable: 'abscess', atLeast: 0.3, paramStatus: 'illustrative_needs_review' },
      text: 'Red, warm, swollen area on the forearm (draft).',
      provenance: prov('forearm-swelling'),
    },
  ],
  actions: [
    {
      id: 'ask-history', phase: 'history', label: 'Take the history',
      result: 'Scratch 4 days ago. Area has grown and become painful. Reports feeling feverish.',
      minutes: 5, effects: [], complications: [], commits: false,
      debrief: 'Draft teaching point, pending source and clinician review.', provenance: prov('ask-history'),
    },
    {
      id: 'examine-swelling', phase: 'exam', label: 'Examine the forearm',
      result: 'Warm, tender, fluctuant swelling on the forearm.',
      minutes: 5, effects: [], complications: [], commits: false,
      debrief: 'Draft teaching point, pending source and clinician review.', provenance: prov('examine-swelling'),
    },
    {
      id: 'order-culture', phase: 'test', label: 'Send pus for culture',
      result: 'Pus sent for culture.',
      minutes: 20, effects: [], complications: [], commits: false,
      debrief: 'Draft teaching point, pending source and clinician review.', provenance: prov('order-culture'),
    },
    {
      id: 'drain-abscess', phase: 'treatment', label: 'Incise and drain the abscess',
      result: 'The abscess is opened and drained.',
      minutes: 60,
      effects: [{ variable: 'abscess', delta: -0.5, paramStatus: 'illustrative_needs_review' }],
      complications: [], commits: true,
      debrief: 'Draft teaching point, pending source and clinician review.', provenance: prov('drain-abscess'),
    },
    {
      id: 'antibiotics-only', phase: 'treatment', label: 'Prescribe antibiotics only',
      result: 'Antibiotics are prescribed without drainage.',
      minutes: 60, effects: [], commits: true,
      complications: [{
        id: 'abscess-persists-raised', label: 'Abscess may persist',
        probability: notSourced('No clinician-reviewed number. Risk raised, outcome not simulated.'),
        delayMin: 0, effects: [],
        text: 'Without drainage the abscess may persist. Draft text, pending clinician review.',
        provenance: prov('abscess-persists-raised'),
      }],
      debrief: 'Draft teaching point, pending source and clinician review.', provenance: prov('antibiotics-only'),
    },
  ],
  preferredPath: ['ask-history', 'examine-swelling', 'order-culture', 'drain-abscess'],
  outcomes: {
    good: 'DRAFT outcome text, pending clinician review.',
    poor: 'DRAFT outcome text, pending clinician review.',
  },
  pearls: ['DRAFT teaching points, pending source and clinician review.'],
})
