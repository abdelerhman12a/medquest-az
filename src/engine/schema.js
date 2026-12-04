// Zod schema for causal case files. Parsed at module load (build and test time),
// so an invalid case fails loudly instead of reaching the player.
// Rules: every rule carries provenance; numbers the sources do not support are
// tagged "not_sourced" with a null value, never presented as clinical truth.
import { z } from 'zod'

export const REVIEW_STATUS = z.enum(['draft', 'needs_clinician_review', 'reviewed'])
export const EVIDENCE_GRADE = z.enum(['guideline', 'systematic_review', 'rct', 'cohort', 'textbook_pointer', 'expert_opinion', 'not_sourced'])
export const PARAM_STATUS = z.enum(['sourced', 'illustrative_needs_review'])

export const Provenance = z.object({
  source: z.string().min(1),
  locator: z.string().min(1),
  grade: EVIDENCE_GRADE,
  url: z.string().url().optional(),
  reviewStatus: REVIEW_STATUS,
}).strict()

export const Variable = z.object({
  id: z.string().regex(/^[a-z][A-Za-z0-9]*$/),
  label: z.string().min(1),
  initial: z.number().min(0).max(1),
  hidden: z.boolean(),
}).strict()

export const Effect = z.object({
  variable: z.string().min(1),
  delta: z.number().min(-1).max(1),
  paramStatus: PARAM_STATUS,
}).strict()

// value null means "risk raised, outcome not simulated": the engine shows the
// risk but never samples or applies effects for it. A number needs a source.
export const Probability = z.object({
  value: z.number().min(0).max(1).nullable(),
  status: z.enum(['sourced', 'not_sourced']),
  note: z.string().min(1),
}).strict().superRefine((p, ctx) => {
  if (p.value === null && p.status !== 'not_sourced') ctx.addIssue({ code: 'custom', message: 'a null probability must be not_sourced' })
  if (p.value !== null && p.status !== 'sourced') ctx.addIssue({ code: 'custom', message: 'a numeric probability must be sourced' })
})

export const Complication = z.object({
  id: z.string().regex(/^[a-z][a-z0-9-]*$/),
  label: z.string().min(1),
  probability: Probability,
  delayMin: z.number().int().min(0),
  effects: z.array(Effect),
  text: z.string().min(1),
  provenance: Provenance,
}).strict()

export const Action = z.object({
  id: z.string().regex(/^[a-z][a-z0-9-]*$/),
  phase: z.enum(['history', 'exam', 'test', 'treatment']),
  label: z.string().min(1),
  result: z.string().min(1),
  minutes: z.number().int().min(0),
  effects: z.array(Effect),
  complications: z.array(Complication),
  commits: z.boolean(),
  debrief: z.string().min(1),
  provenance: Provenance,
}).strict()

// A sign is a visible or examinable finding. It is shown only when its variable
// reaches the threshold. Thresholds are presentation choices (paramStatus marks them),
// not clinical numbers. This list is the single source for the body figure and the text.
export const SIGN_REGION = z.enum(['face', 'neck', 'chest', 'abdomen', 'flank', 'arm', 'leg', 'back', 'skin', 'general'])
export const Sign = z.object({
  id: z.string().regex(/^[a-z][a-z0-9-]*$/),
  label: z.string().min(1),
  region: SIGN_REGION,
  visibleWhen: z.object({
    variable: z.string().min(1),
    atLeast: z.number().min(0).max(1),
    paramStatus: PARAM_STATUS,
  }).strict(),
  text: z.string().min(1),
  provenance: Provenance,
  // Optional ontology cross-check (HPO). match says how closely the HPO term fits the sign;
  // 'none' means no HPO term describes the sign. Teaching aid only, never a clinical code.
  ontology: z.object({
    hpo: z.array(z.string().regex(/^HP:\d{7}$/)).default([]),
    match: z.enum(['direct', 'partial', 'none']),
    note: z.string().min(1).optional(),
  }).strict().optional(),
}).strict()

// Each anchor set may be empty for a draft case: then no vitals are shown.
export const VitalAnchors = z.object({
  recovered: z.record(z.string(), z.number()),
  initial: z.record(z.string(), z.number()),
  critical: z.record(z.string(), z.number()),
}).strict()

// A label for numbers that have no per-record source (vignette, vitals, outcomes, pearls).
// path is a dotted path; "*" matches any segment, e.g. "actions.*.minutes" or "vitals".
export const NumberTag = z.object({
  path: z.string().min(1),
  status: z.enum(['illustrative_needs_review', 'needs_clinician_review']),
  note: z.string().min(1),
}).strict()

export const CaseFile = z.object({
  id: z.string().regex(/^[a-z][a-z0-9-]*$/),
  title: z.string().min(1),
  vignette: z.string().min(1),
  organism: z.string().min(1),
  reviewStatus: REVIEW_STATUS,
  variables: z.array(Variable).min(1),
  vitals: VitalAnchors,
  signs: z.array(Sign).default([]),
  actions: z.array(Action).min(1),
  preferredPath: z.array(z.string()).min(1),
  outcomes: z.object({ good: z.string().min(1), poor: z.string().min(1) }).strict(),
  pearls: z.array(z.string()).min(1),
  // Primary-guideline references (org, title, year, URL). Empty when none has been checked yet.
  references: z.array(z.object({ org: z.string().min(1), title: z.string().min(1), year: z.union([z.number(), z.string()]), url: z.string().url() }).strict()).default([]),
  numberTags: z.array(NumberTag).default([]),
}).strict().superRefine((c, ctx) => {
  const varIds = new Set(c.variables.map(v => v.id))
  if (!varIds.has('illness')) ctx.addIssue({ code: 'custom', message: 'the case needs an "illness" variable that drives vitals' })
  const signIds = new Set()
  for (const s of c.signs) {
    if (signIds.has(s.id)) ctx.addIssue({ code: 'custom', message: `duplicate sign ${s.id}` })
    signIds.add(s.id)
    if (!varIds.has(s.visibleWhen.variable)) ctx.addIssue({ code: 'custom', message: `sign ${s.id}: unknown variable ${s.visibleWhen.variable}` })
  }
  const actionIds = new Set()
  const compIds = new Set()
  for (const a of c.actions) {
    if (actionIds.has(a.id)) ctx.addIssue({ code: 'custom', message: `duplicate action ${a.id}` })
    actionIds.add(a.id)
    for (const e of a.effects) {
      if (!varIds.has(e.variable)) ctx.addIssue({ code: 'custom', message: `${a.id}: unknown variable ${e.variable}` })
      // Vitals never move from a player's action (spec rule). Only complications can move illness.
      if (e.variable === 'illness') ctx.addIssue({ code: 'custom', message: `${a.id}: an action may not change illness` })
    }
    for (const k of a.complications) {
      if (compIds.has(k.id)) ctx.addIssue({ code: 'custom', message: `duplicate complication ${k.id}` })
      compIds.add(k.id)
      for (const e of k.effects) if (!varIds.has(e.variable)) ctx.addIssue({ code: 'custom', message: `${k.id}: unknown variable ${e.variable}` })
    }
  }
  for (const id of c.preferredPath) if (!actionIds.has(id)) ctx.addIssue({ code: 'custom', message: `preferredPath unknown action ${id}` })
  for (const id of c.preferredPath) {
    const a = c.actions.find(x => x.id === id)
    if (a && !a.commits && a.phase === 'treatment') ctx.addIssue({ code: 'custom', message: `${id}: treatment actions on the preferred path must commit` })
  }
})

// Parses and returns the case, or throws a ZodError with readable issues.
export function parseCase(raw) {
  return CaseFile.parse(raw)
}
