// Causal-format cases. The 10 classic cases in lib/cases.js stay frozen as
// "Classic mode": they are not ported or edited in stage 2.
import { ehecHus } from './ehec-hus.js'
import { forearmAbscess } from './forearm-abscess.js'

export const CAUSAL_CASES = Object.freeze([ehecHus, forearmAbscess])
export const CAUSAL_BY_ID = Object.freeze(Object.fromEntries(CAUSAL_CASES.map(c => [c.id, c])))
