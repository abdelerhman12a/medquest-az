// Pure causal engine. No React, no Three.js, no Math.random.
// A run is { caseFile, seed, log }. The log is append-only and frozen: a step
// appends an entry, a rewind appends a rewind entry. Nothing is ever removed,
// so the full history (including abandoned branches) is kept for review.
// State is derived by replaying the log, so the same log always gives the same state.
import { unitDraw } from './prng.js'

const clamp01 = x => Math.min(1, Math.max(0, x))

function freezeEntry(entry) {
  return Object.freeze(entry)
}

export function createRun(caseFile, seed = 1) {
  return Object.freeze({ caseFile, seed: seed >>> 0, log: Object.freeze([]) })
}

function appendEntry(run, entry) {
  return Object.freeze({ ...run, log: Object.freeze([...run.log, freezeEntry(entry)]) })
}

export function actionById(caseFile, actionId) {
  return caseFile.actions.find(a => a.id === actionId)
}

// The active timeline: action ids that still count after any rewinds.
export function activeSteps(run) {
  let timeline = []
  for (const e of run.log) {
    if (e.type === 'action') timeline = [...timeline, e.actionId]
    else if (e.type === 'rewind') timeline = timeline.slice(0, e.to)
  }
  return timeline
}

export function step(run, actionId) {
  if (!actionById(run.caseFile, actionId)) throw new Error(`unknown action ${actionId}`)
  return appendEntry(run, { type: 'action', actionId })
}

// Keep the first `keepSteps` active steps; the rest stay in the log but stop counting.
export function rewind(run, keepSteps) {
  const active = activeSteps(run).length
  if (!Number.isInteger(keepSteps) || keepSteps < 0 || keepSteps > active) throw new Error(`cannot rewind to ${keepSteps} of ${active}`)
  return appendEntry(run, { type: 'rewind', to: keepSteps })
}

// Replays the active timeline from the start. Vitals depend only on `illness`.
export function stateOf(run) {
  const c = run.caseFile
  const vars = Object.fromEntries(c.variables.map(v => [v.id, v.initial]))
  let clock = 0
  let draws = 0
  let queue = []
  const fired = []
  const risks = []
  const applyEffects = effects => { for (const e of effects) vars[e.variable] = clamp01(vars[e.variable] + e.delta) }
  const fireDue = () => {
    queue.sort((a, b) => a.at - b.at || a.id.localeCompare(b.id))
    while (queue.length && queue[0].at <= clock) {
      const ev = queue.shift()
      applyEffects(ev.effects)
      fired.push(ev.id)
    }
  }
  for (const actionId of activeSteps(run)) {
    const action = actionById(c, actionId)
    applyEffects(action.effects)
    clock += action.minutes
    fireDue()
    for (const k of action.complications) {
      if (k.probability.value === null) {
        if (!risks.includes(k.id)) risks.push(k.id)
        continue
      }
      const d = unitDraw(run.seed, draws)
      draws += 1
      if (d < k.probability.value) queue.push({ at: clock + k.delayMin, id: k.id, effects: k.effects })
    }
    fireDue()
  }
  return { clock, vars, pending: queue.map(q => q.id), fired, risks }
}

// Vitals are a piecewise line through the anchors: illness 0 = recovered,
// 0.5 = initial, 1 = critical. Returns null when the case has no anchors (draft).
export function vitalsFor(caseFile, illness) {
  const { recovered, initial, critical } = caseFile.vitals
  const keys = Object.keys(initial)
  if (!keys.length) return null
  const out = {}
  for (const k of keys) {
    if (recovered[k] === undefined || critical[k] === undefined) continue
    out[k] = illness <= 0.5
      ? recovered[k] + (initial[k] - recovered[k]) * (illness / 0.5)
      : initial[k] + (critical[k] - initial[k]) * ((illness - 0.5) / 0.5)
  }
  return out
}

// Compares the player's active path with the one preferred path. It does not rank
// other paths or invent odds: a path with raised risks gets "not simulated" text.
export function compareWithPreferred(run) {
  const c = run.caseFile
  const st = stateOf(run)
  const taken = activeSteps(run)
  const preferred = [...c.preferredPath]
  const missing = preferred.filter(id => !taken.includes(id))
  const offPath = taken.filter(id => !preferred.includes(id) && actionById(c, id).commits)
  const risksRaised = st.risks.map(id => {
    const k = c.actions.flatMap(a => a.complications).find(x => x.id === id)
    return { id, text: k.text }
  })
  let outcome
  if (st.fired.length) outcome = { kind: 'poor', text: c.outcomes.poor }
  else if (risksRaised.length || offPath.length) outcome = { kind: 'not_simulated', text: 'Risk raised on this path. Outcome not simulated: no clinician-reviewed number exists for it.' }
  else if (missing.length) outcome = { kind: 'unfinished', text: 'The preferred path is not finished yet.' }
  else outcome = { kind: 'good', text: c.outcomes.good }
  return { preferredPath: preferred, taken, missing, offPath, risksRaised, outcome, vitals: vitalsFor(c, st.vars.illness) }
}
