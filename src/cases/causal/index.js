// Causal-format cases. The ported classic cases (stage 5) sit alongside EHEC and the forearm draft.
// lib/cases.js still holds the original classic data for "Classic mode".
import { ehecHus } from './ehec-hus.js'
import { forearmAbscess } from './forearm-abscess.js'
import { staphAureusAbscess } from './staph-aureus-abscess.js'
import { strepPharyngitis } from './strep-pharyngitis.js'
import { meningococcemia } from './meningococcemia.js'
import { diphtheria } from './diphtheria.js'
import { tetanus } from './tetanus.js'
import { upecPyelonephritis } from './upec-pyelonephritis.js'
import { typhoid } from './typhoid.js'
import { cholera } from './cholera.js'
import { pseudomonasBurn } from './pseudomonas-burn.js'
import { tuberculosis } from './tuberculosis.js'

export const CAUSAL_CASES = Object.freeze([
  ehecHus,
  forearmAbscess,
  staphAureusAbscess,
  strepPharyngitis,
  meningococcemia,
  diphtheria,
  tetanus,
  upecPyelonephritis,
  typhoid,
  cholera,
  pseudomonasBurn,
  tuberculosis,
])
export const CAUSAL_BY_ID = Object.freeze(Object.fromEntries(CAUSAL_CASES.map(c => [c.id, c])))
