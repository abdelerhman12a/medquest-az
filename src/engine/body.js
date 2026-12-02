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
