// Single source of truth for what the patient shows. The body figure, the sign list
// and the exam text all read bodySignState(); nothing else decides what is visible.
// Pure: no React, no Three.js.
import { stateOf, vitalsFor } from './run.js'

// Which signs show for a given set of variable values. A sign is shown when its
// variable is at or above its threshold.
export function signsFor(caseFile, vars) {
  return caseFile.signs.map(s => ({
    id: s.id,
    label: s.label,
    region: s.region,
    text: s.text,
    visible: vars[s.visibleWhen.variable] >= s.visibleWhen.atLeast,
    provenance: s.provenance,
  }))
}

// The state a learner may see. Hidden variables are never returned here; they
// appear only through the post-debrief reveal (revealHidden).
export function bodySignState(run) {
  const st = stateOf(run)
  const all = signsFor(run.caseFile, st.vars)
  const visible = all.filter(s => s.visible)
  const byRegion = {}
  for (const s of visible) {
    if (!byRegion[s.region]) byRegion[s.region] = []
    byRegion[s.region].push(s.id)
  }
  // The illness value drives how strong the visible signs look. It is passed on only when the case
  // shows it to the learner (a hidden variable never leaves this module).
  const illnessVar = run.caseFile.variables.find(v => v.id === 'illness')
  return {
    clock: st.clock,
    visible,
    notShownCount: all.length - visible.length,
    byRegion,
    vitals: vitalsFor(run.caseFile, st.vars.illness),
    illness: illnessVar && !illnessVar.hidden ? st.vars.illness : undefined,
  }
}

// Only for the under-the-hood reveal after the debrief: every variable, hidden or not.
export function revealHidden(run) {
  const st = stateOf(run)
  return run.caseFile.variables.map(v => ({ id: v.id, label: v.label, hidden: v.hidden, value: st.vars[v.id] }))
}
