// Pure checks for the presentation auditor (scripts/presentation-audit.mjs). The browser run collects
// the numbers from the 3D view (window.__causalAudit, see components/CausalBody3D.jsx) and the screenshots;
// these functions decide PASS or FAIL and give the reason in plain words.

export const THRESHOLDS = Object.freeze({
  // The figure (bounding box of the body on the screen) must fill at least this share of the frame height.
  minFigureHeight: 0.6,
  // Region around a sign marker that must change when its body cue is turned on (half-width in CSS px).
  regionPx: 60,
  // A pixel counts as changed when one colour channel moves by more than this (0 to 255).
  diffLevel: 18,
  // Changed pixels needed in the region for the cue to count as visible.
  changedPixels: 40,
  // Distinct colour zones needed in a burn's area (the burn is drawn as several matte zones).
  burnColourGroups: 4,
})

// Posture the case text asks for, and the check the figure's posture must pass. Each rule reads the case
// wording (label and text of the visible signs), so it does not depend on the cue rules.
const POSTURE_RULES = Object.freeze([
  { re: /\barch/i, label: 'an arched back', ok: p => p.arch > 0 },
  { re: /guard|holding/i, label: 'leaning forward while guarding', ok: p => p.lean > 0 },
  { re: /flank/i, label: 'a hand on the flank', ok: p => p.arms === 'flank' },
  { re: /hands? (over|on) the (abdomen|belly)|holding the (abdomen|belly)|holds both hands/i, label: 'both hands on the belly', ok: p => p.arms === 'belly' },
  { re: /shiver|rigor/i, label: 'shaking', ok: p => p.shiver > 0 },
])

// Every marker must be inside the picture and not hidden behind the body.
export function markerChecks(payload) {
  const reasons = []
  for (const m of payload.markers) {
    if (!m.inView) reasons.push(`sign ${m.number} (${m.label}) is off the picture`)
    if (m.occluded) reasons.push(`sign ${m.number} (${m.label}) is hidden behind the body`)
  }
  return reasons
}

// The signs on the figure must be the signs the case shows at this step (same ids, both ways).
export function signSetChecks(payload, expectedIds) {
  const shown = new Set(payload.markers.map(m => m.id))
  const want = new Set(expectedIds)
  const reasons = []
  for (const id of want) if (!shown.has(id)) reasons.push(`expected sign not on the figure: ${id}`)
  for (const id of shown) if (!want.has(id)) reasons.push(`sign on the figure but not in the case at this step: ${id}`)
  return reasons
}

// The numbered list under the figure and the numbered badges on the figure must match the markers.
export function badgeChecks(payload, listCount, badgeTexts) {
  const reasons = []
  if (listCount !== payload.markers.length) reasons.push(`numbered list has ${listCount} items for ${payload.markers.length} markers`)
  const want = payload.markers.map(m => String(m.number)).join(',')
  if (badgeTexts.join(',') !== want) reasons.push(`numbered badges (${badgeTexts.join(', ') || 'none'}) do not match the markers (${want || 'none'})`)
  return reasons
}

// The figure's bounding box must fill enough of the frame.
export function coverageChecks(payload, min = THRESHOLDS.minFigureHeight) {
  const h = payload.coverage.height
  if (h >= min) return []
  return [`figure fills ${Math.round(h * 100)}% of the frame height, needs at least ${Math.round(min * 100)}%`]
}

// The posture must match the case wording both ways: asked for means shown, shown means asked for.
export function postureChecks(payload, visible) {
  const reasons = []
  const text = visible.map(s => `${s.label} ${s.text}`).join(' ')
  for (const rule of POSTURE_RULES) {
    const asked = rule.re.test(text)
    const shown = rule.ok(payload.pose)
    if (asked && !shown) reasons.push(`posture: the case describes ${rule.label}, the figure does not show it`)
    if (!asked && shown) reasons.push(`posture: the figure shows ${rule.label}, the case does not describe it`)
  }
  return reasons
}

// The body cues on the figure must be the ones the case signs give.
export function cueChecks(payload, expectedCues) {
  const got = [...payload.cues].sort().join(',')
  const want = [...expectedCues].sort().join(',')
  if (got === want) return []
  return [`body cues on the figure (${got || 'none'}) differ from the case data (${want || 'none'})`]
}

// Counts the pixels in a square region (centre x, y, half-width r) where two RGBA images differ.
export function changedPixels(a, b, width, height, x, y, r, level = THRESHOLDS.diffLevel) {
  let changed = 0
  const x0 = Math.max(0, Math.floor(x - r))
  const x1 = Math.min(width, Math.ceil(x + r))
  const y0 = Math.max(0, Math.floor(y - r))
  const y1 = Math.min(height, Math.ceil(y + r))
  for (let j = y0; j < y1; j++) {
    for (let i = x0; i < x1; i++) {
      const k = (j * width + i) * 4
      const d = Math.max(Math.abs(a[k] - b[k]), Math.abs(a[k + 1] - b[k + 1]), Math.abs(a[k + 2] - b[k + 2]))
      if (d > level) changed += 1
    }
  }
  return changed
}

// Distinct colours among the changed pixels in a region (each channel grouped to 8 steps). A burn is
// drawn as several zones of different colours, so its area must show more than one colour group.
export function changedColourGroups(a, b, width, height, x, y, r, level = THRESHOLDS.diffLevel) {
  const groups = new Set()
  const x0 = Math.max(0, Math.floor(x - r))
  const x1 = Math.min(width, Math.ceil(x + r))
  const y0 = Math.max(0, Math.floor(y - r))
  const y1 = Math.min(height, Math.ceil(y + r))
  for (let j = y0; j < y1; j++) {
    for (let i = x0; i < x1; i++) {
      const k = (j * width + i) * 4
      const d = Math.max(Math.abs(a[k] - b[k]), Math.abs(a[k + 1] - b[k + 1]), Math.abs(a[k + 2] - b[k + 2]))
      if (d > level) groups.add(`${a[k] >> 5},${a[k + 1] >> 5},${a[k + 2] >> 5}`)
    }
  }
  return groups.size
}

// A burn must show several zones (heat, blister, dead skin), not one flat colour.
export function zoneCheck(groups, label, need = THRESHOLDS.burnColourGroups) {
  if (groups >= need) return []
  return [`"${label}" shows only ${groups} colour zone(s), needs ${need}: it should look like a burn, not one flat patch`]
}

// The body cue of a sign must show as a change in the sign's area when the cue is on.
export function effectCheck(changed, label, need = THRESHOLDS.changedPixels) {
  if (changed >= need) return []
  return [`no visible change at "${label}" (${changed} changed pixels, needs ${need})`]
}

export function verdict(reasons) {
  return reasons.length ? 'FAIL' : 'PASS'
}
