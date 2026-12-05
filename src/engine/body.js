// Pure helpers for the body view (no React, no Three.js). The 3D body, the flat figure
// and the sign list all use these, so they agree on where each visible sign sits.
import { REGION_ANCHORS, anchorFor } from './regions.js'

// Flat figure space (viewBox 0 0 200 420). Markers stay inside it with this margin.
export const FIGURE = Object.freeze({ width: 200, height: 420, margin: 12, spread: 22 })

// Every visible sign gets its own marker. Signs that share a region are spread
// sideways from the region anchor so none is drawn on top of another (bug h).
export function markerPlacements(visibleSigns) {
  const groups = {}
  for (const s of visibleSigns) {
    if (!groups[s.region]) groups[s.region] = []
    groups[s.region].push(s)
  }
  const out = []
  let number = 0
  for (const s of visibleSigns) {
    const group = groups[s.region]
    const k = group.indexOf(s)
    // A burn marker sits beside the forearm, off the body, so it does not cover the burn patch.
    const at = signCues(s).includes('burn') ? BURN_MARKER_AT : anchorFor(s.region)
    const dx = (k - (group.length - 1) / 2) * FIGURE.spread
    const x = clamp(at.x + dx, FIGURE.margin, FIGURE.width - FIGURE.margin)
    const y = clamp(at.y, FIGURE.margin, FIGURE.height - FIGURE.margin)
    number += 1
    out.push({ id: s.id, number, region: s.region, label: s.label, text: s.text, x, y })
  }
  return out
}

// Flat-figure point of the burn marker: outside the patient's right forearm, level with the patch.
export const BURN_MARKER_AT = Object.freeze({ x: 16, y: 206 })

// Map a flat-figure point to 3D world units, centred on the body, y up.
export function figurePointTo3D(x, y) {
  return { x: (x - FIGURE.width / 2) / 100, y: (210 - y) / 100, z: 0 }
}

// Breathing animation period from the case respiratory rate. This drives only the
// chest motion in the picture; it is not a clinical measurement. The rate is clamped to
// a range the animation can show (4 to 60 breaths per minute). No rate, no motion.
export function breathingPeriodSeconds(rr) {
  if (typeof rr !== 'number' || !Number.isFinite(rr) || rr <= 0) return null
  return 60 / clamp(rr, 4, 60)
}

// True when the browser can make a WebGL context. The factory is injectable so the
// check can be tested without a real canvas. Any exception counts as "no WebGL".
export function webglAvailable(createCanvas = defaultCanvas) {
  try {
    const canvas = createCanvas()
    if (!canvas || typeof canvas.getContext !== 'function') return false
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
  } catch {
    return false
  }
}

function defaultCanvas() {
  if (typeof document === 'undefined') return null
  return document.createElement('canvas')
}

export function regionsWithSigns(visibleSigns) {
  return [...new Set(visibleSigns.map(s => s.region))].filter(r => REGION_ANCHORS[r])
}

function clamp(v, lo, hi) {
  return Math.min(hi, Math.max(lo, v))
}

// Body proportions for the procedural figure (adult units: about 1 unit = 0.47 m, feet at
// feetY, crown at crownY, chin at chinY, all on the same scale as the flat figure above).
// The child is the adult figure scaled down with a larger head, so the proportions stay
// human. Female adds narrower shoulders and wider hips. This is a visual cue, not anatomy.
export const ADULT_BODY = Object.freeze({ feetY: -1.9, chinY: 1.4, crownY: 1.92 })

export function figureVariantFromText(text) {
  const t = String(text || '').toLowerCase()
  const age = t.match(/(\d+)[\s-]*(year|yr|month)s?[\s-]*old/)
  let child
  if (age) child = age[2] === 'month' || Number(age[1]) < 12
  else child = /\b(infant|toddler|baby|newborn|child|boy|girl)\b/.test(t)
  const femaleCues = (t.match(/\b(girl|woman|female|she|her)\b/g) || []).length
  const maleCues = (t.match(/\b(boy|man|male|he|his)\b/g) || []).length
  return { sex: femaleCues > maleCues ? 'female' : 'male', child: Boolean(child) }
}

// Age in years from the vignette ("9-year-old", "6-month-old"), or null when the text gives none.
export function figureAgeFromText(text) {
  const t = String(text || '').toLowerCase()
  const age = t.match(/(\d+)[\s-]*(year|yr|month)s?[\s-]*old/)
  if (!age) return null
  const n = Number(age[1])
  return age[2] === 'month' ? n / 12 : n
}

// Height of the optional Mixamo character as a share of an adult, from the age in years (piecewise
// linear). A 9-year-old is about 0.68, a 15-year-old about 0.9, an adult 1. A child with no age
// given is 0.68. An adult, or a teen with no child flag, is 1 unless an age says otherwise.
const CHARACTER_HEIGHT_BY_AGE = Object.freeze([[0, 0.42], [2, 0.5], [6, 0.6], [9, 0.68], [12, 0.8], [13, 0.88], [17, 0.93], [18, 1]])
export function characterHeightScale(variant = {}, ageYears = null) {
  if (!Number.isFinite(ageYears)) return variant.child ? 0.68 : 1
  if (ageYears >= 18) return 1
  const pts = CHARACTER_HEIGHT_BY_AGE
  if (ageYears <= pts[0][0]) return pts[0][1]
  for (let i = 1; i < pts.length; i++) {
    const [a0, s0] = pts[i - 1]
    const [a1, s1] = pts[i]
    if (ageYears <= a1) return s0 + ((s1 - s0) * (ageYears - a0)) / (a1 - a0)
  }
  return 1
}

export function figureProportions(variant = {}) {
  const female = variant.sex === 'female'
  const child = Boolean(variant.child)
  const scale = child ? 0.56 : 1
  const headScale = child ? 1.45 : 1
  const feetRoot = scale * ADULT_BODY.feetY
  const crownRoot = scale * (ADULT_BODY.chinY + (ADULT_BODY.crownY - ADULT_BODY.chinY) * headScale)
  const centerY = (feetRoot + crownRoot) / 2
  return {
    sex: female ? 'female' : 'male',
    child,
    female,
    scale,
    headScale,
    centerY,
    feetY: feetRoot - centerY,
    chinY: scale * ADULT_BODY.chinY - centerY,
    crownY: crownRoot - centerY,
    shoulder: female ? 0.93 : 1,
    hip: female ? 1.06 : 1,
    chest: female ? 0.96 : 1,
  }
}

// Where a flat-figure marker sits on the procedural body for a given variant. The marker
// follows the same anatomy: below the chin it scales with the body, above it with the head.
export function figureMarkerPosition(x, y, variant = {}, seated = false) {
  const adult = figurePointTo3D(x, y)
  const P = figureProportions(variant)
  const inHead = adult.y > ADULT_BODY.chinY
  const yBody = inHead ? ADULT_BODY.chinY + (adult.y - ADULT_BODY.chinY) * P.headScale : adult.y
  const xBody = inHead ? adult.x * P.headScale : adult.x
  const frontZ = (inHead ? 0.2 * P.headScale : 0.2) * P.scale + 0.06
  const drop = seated ? proceduralSeatDrop(variant) : 0
  return { x: xBody * P.scale, y: yBody * P.scale - P.centerY + drop, z: frontZ }
}

// Seated on the exam couch: the top of the couch and the height of the hip joint (scene units, feet at
// ADULT_BODY.feetY). The figure is lowered so its hip joint sits at SEAT_HIP_Y, just above the couch.
export const SEAT_TOP_Y = -0.6
export const SEAT_HIP_Y = -0.46
// Procedural hip joint, in the body's own frame (before the scale and the centring).
const PROC_HIP_Y = 0.03

// How far the procedural body moves down when seated (scene units). Child and adult differ, because the
// child's hip is at another height before seating.
export function proceduralSeatDrop(variant = {}) {
  const P = figureProportions(variant)
  const hipNow = PROC_HIP_Y * P.scale - P.centerY
  return SEAT_HIP_Y - hipNow
}

// Where a flat-figure marker sits on the optional Mixamo character. The character is the adult
// frame (feet at ADULT_BODY.feetY) scaled about the feet by heightScale, so a child's markers shrink
// with the body. The marker floats in front of the chest and face. dy moves it down when seated.
export function characterMarkerPosition(x, y, heightScale = 1, dy = 0, dz = 0) {
  const adult = figurePointTo3D(x, y)
  const s = heightScale
  const feet = ADULT_BODY.feetY
  return { x: adult.x * s, y: feet + (adult.y - feet) * s + dy, z: 0.32 * s + dz }
}

// Visible-sign cues for the 3D body. Each cue is a short visual change (paler skin, a flush,
// sweat beads, bluish lips, yellow tint, rose spots, purple spots, sunken eyes, neck nodes,
// a bull neck). The cue names come from the sign wording in the case, so a case needs no
// extra data. Only signs that are visible now count. Returns a sorted list of cue names.
export const BODY_CUES = Object.freeze([
  'pallor', 'flush', 'sweat', 'cyanosis', 'jaundice', 'roseSpots', 'purpura', 'sunkenEyes', 'neckNodes', 'bullNeck',
  'mottle', 'burn', 'discharge', 'redPatch', 'pusHead', 'membrane', 'tent', 'grin', 'arch', 'shiver', 'slump', 'guard', 'handsBelly', 'flankHand',
])

// Each rule says when a visible sign asks for a visual cue. Rules read the sign wording (label and
// text) and, where it matters, the sign's region. A sign with no rule is listed as not drawn.
const wordsOf = s => `${s.label || ''} ${s.text || ''}`.toLowerCase()
const CUE_RULES = {
  pallor: s => /\b(pale|pallor|ashen)\b/.test(wordsOf(s)),
  flush: s => /\bflush/.test(wordsOf(s)),
  sweat: s => /\bsweat/.test(wordsOf(s)),
  cyanosis: s => /\b(dusky|mottled|cyanos|cyanot)/.test(wordsOf(s)),
  jaundice: s => /\b(jaundic|yellow|icteric)/.test(wordsOf(s)),
  roseSpots: s => /\brose[ -]?(coloured|colored)?[ -]?spots?\b/.test(wordsOf(s)),
  purpura: s => /\bpurp/.test(wordsOf(s)),
  sunkenEyes: s => /\bsunken eyes?\b/.test(wordsOf(s)),
  neckNodes: s => /\b(lymph|lumps?|nodes?)\b/.test(wordsOf(s)),
  bullNeck: s => /\b(bull neck|swollen neck)\b/.test(wordsOf(s)),
  mottle: s => /\bmottled\b/.test(wordsOf(s)),
  burn: s => /\bburns?\b/.test(wordsOf(s)),
  discharge: s => /\bdischarg/.test(wordsOf(s)) && s.region === 'arm',
  redPatch: s => /\bswol|\bswell/.test(wordsOf(s)) && (s.region === 'arm' || s.region === 'leg'),
  // The pale centre of an abscess on a red swelling: "a pointing pus head", "fluctuant", or "red ... swollen".
  pusHead: s => {
    const w = wordsOf(s)
    return (/\b(pus|pointing|fluctuant)\b/.test(w) || (/\bred\b/.test(w) && /\bswollen\b/.test(w))) && (s.region === 'arm' || s.region === 'leg')
  },
  // A grey membrane over the tonsils or throat, seen with the mouth held open.
  membrane: s => /\bmembrane\b/.test(wordsOf(s)),
  tent: s => /\btent(ed|s)?\b/.test(wordsOf(s)),
  grin: s => /\b(grin|jaw locked|clench)/.test(wordsOf(s)),
  arch: s => /\barch/.test(wordsOf(s)) && s.region === 'back',
  shiver: s => /\b(shiver|rigor)/.test(wordsOf(s)),
  slump: s => /\b(drows|lethar|unrous|stupor)/.test(wordsOf(s)),
  guard: s => /\b(holding|guard)/.test(wordsOf(s)) && (s.region === 'abdomen' || s.region === 'flank'),
  // Both hands held over the belly ("holds both hands over the abdomen", "holding the abdomen").
  handsBelly: s => /\b(hands?|holding)\b[^.]*\b(abdomen|belly)\b/.test(wordsOf(s)),
  // One hand held on the flank ("guarding her right flank with her hand").
  flankHand: s => /\bhand\b/.test(wordsOf(s)) && s.region === 'flank',
}

// Short plain-words name of each cue, for the on-screen legend.
export const EFFECT_TEXT = Object.freeze({
  pallor: 'skin paler',
  flush: 'warm flush on the cheeks',
  sweat: 'beads of sweat on the forehead and face',
  cyanosis: 'bluish tint on the skin and lips',
  jaundice: 'yellow tint on the skin and whites of the eyes',
  roseSpots: 'pink spots on the trunk',
  purpura: 'purple spots on the legs and ankles',
  sunkenEyes: 'dark hollows under the eyes',
  neckNodes: 'bumps on the sides of the neck',
  bullNeck: 'thickened neck',
  mottle: 'blotchy, marbled patches on the skin',
  burn: 'burn on the forearm: red skin, blisters and dark dead skin',
  discharge: 'blue-green wet discharge from the burn',
  redPatch: 'red, hot swelling on the arm',
  pusHead: 'pale yellow centre on the red swelling',
  membrane: 'grey membrane at the back of the mouth and throat',
  tent: 'pinched skin stays up on the forearm',
  grin: 'tight, fixed grin',
  arch: 'back arched backwards',
  shiver: 'body shaking',
  slump: 'head drooping forward',
  guard: 'body bent forward, guarding the belly or side',
  handsBelly: 'both hands held over the abdomen, elbows out',
  flankHand: 'one hand held on the flank',
})

// Cues that are painted as decals on any body (procedural or character).
// Cues the procedural body already draws with its own shapes; for that body the decal is skipped.
export const PROCEDURAL_BUILT_IN = Object.freeze(['roseSpots', 'purpura', 'sweat', 'sunkenEyes', 'neckNodes', 'bullNeck'])

export function signCues(sign) {
  return BODY_CUES.filter(c => CUE_RULES[c](sign))
}

export function bodyCues(visibleSigns = []) {
  const found = new Set()
  for (const s of visibleSigns) for (const c of signCues(s)) found.add(c)
  return BODY_CUES.filter(c => found.has(c))
}

// Severity from the case illness value (0 to 1). The case starts near 0.5 and moves with treatment, so
// a fixed mapping shows a milder or worse picture as the run goes on. Quantised to quarters, so the
// body is repainted only when the picture really changes.
export function severityLevel(illness) {
  if (!Number.isFinite(illness)) return 0.5
  const v = Math.min(1, Math.max(0, (illness - 0.3) / 0.6))
  return Math.round(v * 4) / 4
}

// Flat-figure points (200 x 420 space) and size in world units for each decal cue. Points are spread
// over the body; the scene raycasts from the front to find the skin under each point.
const DECAL_POINTS = Object.freeze({
  roseSpots: { size: 0.05, points: [[88, 150], [106, 160], [120, 176], [92, 196], [104, 212], [82, 184], [112, 140]] },
  purpura: { size: 0.06, points: [[84, 300], [94, 326], [80, 352], [116, 300], [106, 334], [120, 356], [88, 382], [112, 384]] },
  // Beads on the forehead, and a sheen on the skin of the upper legs (the skin marker sits on the shorts).
  sweat: { size: 0.07, points: [[80, 316], [110, 324], [94, 334], [92, 38], [108, 38], [100, 46]] },
  // Vibration lines over the top of the head (the general marker sits above the head, so these keep it in view), then the neck.
  shiver: { size: 0.05, points: [[90, 26], [110, 26], [100, 18], [84, 84], [116, 84], [100, 80]] },
  // Hollows just under each eye (the eyes sit at about y 47), between the eye and the cheek.
  sunkenEyes: { size: 0.085, points: [[94, 55], [106, 55]] },
  // The cheeks, just under the eyes.
  flush: { size: 0.085, points: [[88, 52], [112, 52]] },
  neckNodes: { size: 0.08, points: [[88, 90], [112, 90]] },
  bullNeck: { size: 0.2, points: [[86, 96], [114, 96]] },
  mottle: { size: 0.3, points: [[70, 120], [128, 128], [62, 160], [138, 176], [92, 112], [110, 196]] },
  // On the forearm (the arm marker sits on the hand side of it).
  // A burn across the forearm: several small matte zones (red heat, blister, dead skin) along the arm. Its
  // marker sits beside the arm (see BURN_MARKER_AT), not on the patch.
  burn: { size: 0.065, points: [[40, 160], [43, 172], [38, 184], [42, 192]] },
  // Wet blue-green discharge spots inside the burn.
  discharge: { size: 0.04, points: [[42, 166], [38, 178], [43, 188]] },
  redPatch: { size: 0.14, points: [[36, 206], [36, 222], [38, 214]] },
  // The pale centre sits on the same points as the swelling, just smaller.
  pusHead: { size: 0.09, points: [[36, 206], [36, 222], [38, 214]] },
  // The grey membrane across the open mouth (the mouth is at y about 60 on the flat figure).
  membrane: { size: 0.07, points: [[96, 64], [104, 64]] },
  tent: { size: 0.14, points: [[50, 262]] },
  // A thin, dark mouth line with a band of teeth, not a mask over the chin.
  grin: { size: 0.14, points: [[100, 60]] },
})

// The decals to paint for the cues, scaled by severity: more spots as the picture gets worse.
export function decalPlan(cues = [], severity = 0.5) {
  const sev = Math.min(1, Math.max(0, severity))
  const out = []
  for (const cue of cues) {
    const d = DECAL_POINTS[cue]
    if (!d) continue
    const n = Math.max(1, Math.round(d.points.length * (0.5 + 0.5 * sev)))
    out.push({ kind: cue, size: d.size, opacity: Math.round((0.55 + 0.45 * sev) * 100) / 100, points: d.points.slice(0, n) })
  }
  return out
}

// Posture changes, in radians: a lean forward when guarding (positive), an arched back (backward bend
// of the spine, positive value means a bend back), a drooping head (forward nod) and a small shaking
// amplitude (body units). Zero when the cue is absent.
// arms: 'belly' when both hands are held over the abdomen, 'flank' when the patient's right hand is on
// the flank, null when the arms hang at the sides.
export function posturePlan(cues = [], severity = 0.5) {
  const sev = Math.min(1, Math.max(0, severity))
  return {
    lean: cues.includes('guard') ? 0.14 + 0.06 * sev : 0,
    arch: cues.includes('arch') ? 0.2 + 0.12 * sev : 0,
    slump: cues.includes('slump') ? 0.3 : 0,
    shiver: cues.includes('shiver') ? 0.006 + 0.004 * sev : 0,
    arms: cues.includes('handsBelly') ? 'belly' : cues.includes('flankHand') ? 'flank' : null,
  }
}

// One row per visible sign, in marker order: whether the body shows it, and how.
export function signLegend(visibleSigns = [], markers = []) {
  const byId = new Map(visibleSigns.map(s => [s.id, s]))
  return markers.map(m => {
    const effects = signCues(byId.get(m.id) || {})
    return { number: m.number, id: m.id, label: m.label, drawn: effects.length > 0, effects: effects.map(c => EFFECT_TEXT[c]) }
  })
}
