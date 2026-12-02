// Where each sign region sits on the flat body figure (viewBox 0 0 200 420, front view,
// patient facing the viewer). Pure data so tests can check that every region has a place.
import { SIGN_REGION } from './schema.js'

export const REGION_ANCHORS = Object.freeze({
  face: { x: 100, y: 42 },
  neck: { x: 100, y: 84 },
  chest: { x: 100, y: 128 },
  abdomen: { x: 100, y: 185 },
  flank: { x: 150, y: 185 },
  arm: { x: 48, y: 230 },
  leg: { x: 80, y: 330 },
  back: { x: 100, y: 150 },
  skin: { x: 100, y: 260 },
  general: { x: 100, y: 22 },
})

export function anchorFor(region) {
  if (!SIGN_REGION.options.includes(region)) throw new Error(`unknown sign region ${region}`)
  return REGION_ANCHORS[region]
}
