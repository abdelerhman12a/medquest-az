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
    const anchor = anchorFor(s.region)
    const dx = (k - (group.length - 1) / 2) * FIGURE.spread
    const x = clamp(anchor.x + dx, FIGURE.margin, FIGURE.width - FIGURE.margin)
    const y = clamp(anchor.y, FIGURE.margin, FIGURE.height - FIGURE.margin)
    number += 1
    out.push({ id: s.id, number, region: s.region, label: s.label, text: s.text, x, y })
  }
  return out
}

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
export function figureMarkerPosition(x, y, variant = {}) {
  const adult = figurePointTo3D(x, y)
  const P = figureProportions(variant)
  const inHead = adult.y > ADULT_BODY.chinY
  const yBody = inHead ? ADULT_BODY.chinY + (adult.y - ADULT_BODY.chinY) * P.headScale : adult.y
  const xBody = inHead ? adult.x * P.headScale : adult.x
  const frontZ = (inHead ? 0.2 * P.headScale : 0.2) * P.scale + 0.06
  return { x: xBody * P.scale, y: yBody * P.scale - P.centerY, z: frontZ }
}

// Where a flat-figure marker sits on the optional Mixamo character. The character is the adult
// frame (feet at ADULT_BODY.feetY) scaled about the feet by heightScale, so a child's markers shrink
// with the body. The marker floats in front of the chest and face.
export function characterMarkerPosition(x, y, heightScale = 1) {
  const adult = figurePointTo3D(x, y)
  const s = heightScale
  const feet = ADULT_BODY.feetY
  return { x: adult.x * s, y: feet + (adult.y - feet) * s, z: 0.32 * s }
}

// Visible-sign cues for the 3D body. Each cue is a short visual change (paler skin, a flush,
// sweat beads, bluish lips, yellow tint, rose spots, purple spots, sunken eyes, neck nodes,
// a bull neck). The cue names come from the sign wording in the case, so a case needs no
// extra data. Only signs that are visible now count. Returns a sorted list of cue names.
export const BODY_CUES = Object.freeze([
  'pallor', 'flush', 'sweat', 'cyanosis', 'jaundice', 'roseSpots', 'purpura', 'sunkenEyes', 'neckNodes', 'bullNeck',
])

const CUE_WORDS = [
  ['pallor', /\b(pale|pallor|ashen)\b/],
  ['flush', /\bflush/],
  ['sweat', /\bsweat/],
  ['cyanosis', /\b(dusky|mottled|cyanos|cyanot)/],
  ['jaundice', /\b(jaundic|yellow|icteric)/],
  ['roseSpots', /\brose[ -]?(coloured|colored)?[ -]?spots?\b/],
  ['purpura', /\bpurp/],
  ['sunkenEyes', /\bsunken eyes?\b/],
  ['neckNodes', /\b(lymph|lumps?|nodes?)\b/],
  ['bullNeck', /\b(bull neck|swollen neck)\b/],
]

export function bodyCues(visibleSigns = []) {
  const found = new Set()
  for (const s of visibleSigns) {
    const text = `${s.label || ''} ${s.text || ''}`.toLowerCase()
    for (const [cue, pattern] of CUE_WORDS) if (pattern.test(text)) found.add(cue)
  }
  return BODY_CUES.filter(c => found.has(c))
}
