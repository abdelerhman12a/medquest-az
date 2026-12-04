// Second case, a different shape: a single-decision surgical choice.
// DRAFT. Drainage, culture and antibiotic points are sourced from the Infection and
// Immunity (S5) textbook (Section 1, printed pp. 2-6). History and exam wording are not
// covered by the textbook, so those rules stay not_sourced. No vitals are set (the engine
// then shows no vitals for this case). Do not show to players until a clinician has reviewed it.
import { parseCase } from '../../engine/schema.js'

const DRAFT = 'DRAFT: source not yet attached'
const TEXT = 'Infection and Immunity (S5) Theoretical - Section 1: Bacteriology, printed pp. 2-6 (S. aureus pyogenic infections, diagnosis, treatment, resistance)'
const prov = locator => ({ source: DRAFT, locator, grade: 'not_sourced', reviewStatus: 'draft' })
const sourced = (locator) => ({ source: TEXT, locator, grade: 'textbook_pointer', reviewStatus: 'needs_clinician_review' })
const notSourced = note => ({ value: null, status: 'not_sourced', note })

export const forearmAbscess = parseCase({
  id: 'forearm-abscess',
  numberTags: [
    { path: 'vignette', status: 'illustrative_needs_review', note: 'Numbers in the vignette (ages, durations, counts) are illustrative, with no source in the case text. A clinician must check them.' },
    { path: 'variables.*', status: 'illustrative_needs_review', note: 'Starting values of the hidden variables are illustrative. A clinician must check them.' },
    { path: 'signs.*', status: 'illustrative_needs_review', note: 'Numbers in signs are illustrative. A clinician must check them.' },
    { path: 'actions.*', status: 'illustrative_needs_review', note: 'Numbers in action results and timings are illustrative where the action has no cited source. A clinician must check them.' },
    { path: 'outcomes', status: 'illustrative_needs_review', note: 'Numbers in the outcome text are illustrative. A clinician must check them against the cited source.' },
    { path: 'pearls', status: 'illustrative_needs_review', note: 'Numbers in teaching points are quoted from a cited text or are illustrative. A clinician must check each against the source page.' },
  ],
  title: 'Painful Swelling After a Scratch (draft)',
  vignette: 'A healthy adult notices a painful, red, swollen area on the forearm that began after a scratch 4 days ago. It has grown, and they report feeling feverish.',
  organism: 'Staphylococcus aureus (most likely; confirm by culture)',
  reviewStatus: 'draft',
  variables: [
    { id: 'illness', label: 'Illness severity (drives vitals)', initial: 0.2, hidden: false },
    { id: 'abscess', label: 'Abscess burden', initial: 0.6, hidden: false },
  ],
  vitals: { initial: {}, recovered: {}, critical: {} },
  signs: [
    {
      id: 'forearm-swelling', label: 'Swollen, red forearm', region: 'arm',
      ontology: { hpo: ['HP:0025615'], match: 'partial', note: 'Abscess names a diagnosis. HPO has no term for a swollen red forearm.' },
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
      debrief: 'Draft teaching point. The textbook does not cover the history itself; clinician to write it.', provenance: prov('ask-history'),
    },
    {
      id: 'examine-swelling', phase: 'exam', label: 'Examine the forearm',
      result: 'Warm, tender, fluctuant swelling on the forearm.',
      minutes: 5, effects: [], complications: [], commits: false,
      debrief: 'Draft teaching point. The textbook does not describe these exam findings; clinician to confirm.', provenance: prov('examine-swelling'),
    },
    {
      id: 'order-culture', phase: 'test', label: 'Send pus for culture',
      result: 'Pus sent for culture.',
      minutes: 20, effects: [], complications: [], commits: false,
      debrief: 'Pus is the specimen for a pyogenic abscess. Gram stain shows Gram-positive cocci in clusters; the organism is catalase-positive and grows on blood agar and mannitol salt agar, and susceptibility testing guides antibiotic choice (textbook pp. 2-5).', provenance: sourced('pp. 4-5, specimen, culture and susceptibility testing'),
    },
    {
      id: 'drain-abscess', phase: 'treatment', label: 'Incise and drain the abscess',
      result: 'The abscess is opened and drained.',
      minutes: 60,
      effects: [{ variable: 'abscess', delta: -0.5, paramStatus: 'illustrative_needs_review' }],
      complications: [], commits: true,
      debrief: 'The textbook is explicit: any pus collection such as an abscess has to be surgically evacuated (p. 5). Drainage is the primary treatment.', provenance: sourced('p. 5, treatment: any pus collection has to be surgically evacuated'),
    },
    {
      id: 'antibiotics-only', phase: 'treatment', label: 'Prescribe antibiotics only',
      result: 'Antibiotics are prescribed without drainage.',
      minutes: 60, effects: [], commits: true,
      complications: [{
        id: 'abscess-persists-raised', label: 'Abscess may persist',
        probability: notSourced('No clinician-reviewed number. Risk raised, outcome not simulated.'),
        delayMin: 0, effects: [],
        text: 'Without drainage the abscess may persist. The textbook gives no number for this, so the risk is shown without a figure.',
        provenance: sourced('p. 5, treatment: a pus collection has to be surgically evacuated'),
      }],
      debrief: 'Antibiotics do not replace evacuating a pus collection (textbook p. 5). Antibiotic choice follows susceptibility testing.', provenance: sourced('p. 5, treatment: drainage first, then antibiotics by susceptibility'),
    },
  ],
  preferredPath: ['ask-history', 'examine-swelling', 'order-culture', 'drain-abscess'],
  outcomes: {
    good: 'DRAFT outcome text, pending clinician review. After drainage and the right antibiotic, the swelling settles.',
    poor: 'DRAFT outcome text, pending clinician review. An undrained S. aureus pus collection can spread through the blood, causing invasive disease such as endocarditis or osteomyelitis (textbook p. 2).',
  },
  pearls: [
    'Any pus collection, such as an abscess, has to be surgically evacuated; antibiotics follow susceptibility testing (textbook p. 5).',
    'Staphylococci are catalase-positive; streptococci are catalase-negative (textbook p. 5).',
  ],
})
