// Server-side game engine: evaluation, vitals, scoring.
// Trust model: answer keys and correct-option flags stay server-side in the
// full case data; the client receives only publicCase() (no correct flags).
// Session state itself is client-held for browser-local play and is NOT
// tamper-proof - do not use it for assessed / credentialed scoring.

export const STAGES = ['assessment', 'investigations', 'diagnosis', 'treatment']

export const STAGE_LABELS = {
  assessment: 'Stage 1 - Patient Assessment',
  investigations: 'Stage 2 - Investigations',
  diagnosis: 'Stage 3 - Diagnosis',
  treatment: 'Stage 4 - Treatment & Disposition',
}

const MAX_HEARTS = 3
const BASE_XP = 100
const WRONG_PENALTY = 25

export function clampVital(v, min, max) { return Math.min(max, Math.max(min, v)) }

export function vitalStatus(key, value) {
  switch (key) {
    case 'hr':
      if (value > 100) return { label: 'TACHYCARDIA', level: 'bad' }
      if (value < 60) return { label: 'BRADYCARDIA', level: 'warn' }
      return { label: 'NORMAL', level: 'ok' }
    case 'rr':
      if (value > 22) return { label: 'TACHYPNEA', level: 'bad' }
      if (value < 10) return { label: 'BRADYPNEA', level: 'warn' }
      return { label: 'NORMAL', level: 'ok' }
    case 'temp':
      if (value >= 38.3) return { label: 'PYREXIA', level: 'bad' }
      if (value >= 37.6) return { label: 'FEBRILE', level: 'warn' }
      if (value < 36) return { label: 'HYPOTHERMIA', level: 'bad' }
      return { label: 'NORMAL', level: 'ok' }
    case 'spo2':
      if (value < 90) return { label: 'SEVERE HYPOXIA', level: 'bad' }
      if (value < 94) return { label: 'HYPOXIA', level: 'warn' }
      return { label: 'NORMAL', level: 'ok' }
    default: return { label: '', level: 'ok' }
  }
}

// Start a case session. Pure data - persistence stays on the client (localStorage).
export function startSession(caseData) {
  return {
    caseId: caseData.id,
    stageIndex: 0,
    hearts: MAX_HEARTS,
    xp: 0,
    streak: 0,
    attemptsThisStage: 0,
    vitals: { ...caseData.vitalsInitial },
    state: 'playing', // playing | won | lost
    stageResults: [],
    wrongChoices: [], // 'stageId:optionId' for every wrong answer, used for the loss text
  }
}

export function currentStage(caseData, session) {
  return caseData.stages[session.stageIndex] || null
}

// Evaluate an answer. Returns {correct, feedback, session, stageDone, caseDone}
export function answer(caseData, session, optionId) {
  const stage = currentStage(caseData, session)
  if (!stage || session.state !== 'playing') return { error: 'no-active-stage' }
  const opt = stage.options.find(o => o.id === optionId)
  if (!opt) return { error: 'unknown-option' }

  const s = { ...session, vitals: { ...session.vitals }, stageResults: [...session.stageResults] }
  const correct = !!opt.correct

  if (correct) {
    const gained = Math.max(BASE_XP - WRONG_PENALTY * s.attemptsThisStage, 25)
    s.xp += gained + s.streak * 10
    s.streak += 1
    s.attemptsThisStage = 0
    // TD-01: vitals do NOT recover during assessment, investigations or
    // diagnosis - naming an organism or a test does not treat the patient.
    // Vitals only transition after the treatment stage, as an explicit
    // illustrative teaching snapshot (see timeLabel), not a physiology model.
    const lastStage = s.stageIndex >= caseData.stages.length - 1
    let timeLabel = null
    if (lastStage) {
      s.state = 'won'
      s.vitals = { ...caseData.vitalsRecovered }
      timeLabel = caseData.postTreatmentTimeLabel || 'Illustrative teaching snapshot - 24-48h after starting effective treatment'
    }
    s.stageResults.push({ stage: stage.id, ok: true, timeLabel })
    if (!lastStage) {
      s.stageIndex += 1
    }
    return { correct: true, session: s, stageDone: true, caseDone: lastStage, timeLabel, feedback: opt.feedback, explain: stage.explain || null, reveal: stage.id === 'diagnosis' ? { organism: caseData.organism, family: caseData.family } : undefined, consequence: stage.consequence3d?.[optionId] || null }
  }

  s.hearts -= 1
  s.streak = 0
  s.attemptsThisStage += 1
  s.wrongChoices = [...(session.wrongChoices || []), `${stage.id}:${optionId}`]
  // Vitals deteriorate only in cases flagged as time-critical (deterioratesOnError).
  // Wrong choices always cost a heart; vitals movement is a narrative game mechanic,
  // not a physiological model.
  if (caseData.deterioratesOnError)
  for (const k of Object.keys(s.vitals)) {
    const target = caseData.vitalsCritical[k]
    const cur = s.vitals[k]
    const step = (target - cur) * 0.35
    s.vitals[k] = Math.round((cur + step) * 10) / 10
  }
  if (s.hearts <= 0) s.state = 'lost'
  return { correct: false, session: s, stageDone: false, caseDone: s.state === 'lost', feedback: opt.feedback, consequence: stage.consequence3d?.[optionId] || null }
}

// Loss text: the base outcome plus one note for each wrong choice the learner actually made.
// A drug is therefore named only if it was chosen (bug c).
export function lossOutcome(caseData, session) {
  const base = caseData.outcomeLost || ''
  const notes = caseData.outcomeLostNotes || {}
  const extra = (session?.wrongChoices || []).filter(k => notes[k]).map(k => notes[k])
  return [base, ...extra].filter(Boolean).join(' ')
}

// Public (answer-safe) projection of a case for the client
export function publicCase(c) {
  return {
    id: c.id, section: c.section, sectionId: c.sectionId, title: c.title,
    vignette: c.vignette, source: c.source, contentStatus: c.contentStatus,
    deterioratesOnError: !!c.deterioratesOnError,
    presentation: c.presentation || null,
    vitalsInitial: c.vitalsInitial,
    stages: c.stages.map(st => ({
      id: st.id, label: STAGE_LABELS[st.id], prompt: st.prompt,
      hotspot: st.hotspot,
      options: st.options.map(o => ({ id: o.id, text: o.text })),
    })),
  }
}


