// Seated exam-couch pose: the depth and height offsets that move the body and the sign markers together.
// Pure functions only (no browser). Run with: npm test.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { figureMarkerPosition, characterMarkerPosition, proceduralSeatDrop, SEAT_TOP_Y, SEAT_HIP_Y } from '../src/engine/body.js'
import { seatedHolderY, seatedHolderZ, CHARACTER_FEET_Y, SEAT_KNEE_Z } from '../components/body/characterPose.js'

const ADULT = { sex: 'male', child: false }
const CHILD = { sex: 'male', child: true }

test('seated procedural body: the markers drop by the seat drop, and stay above the couch top', () => {
  const drop = proceduralSeatDrop(ADULT)
  const standing = figureMarkerPosition(100, 128, ADULT, false)
  const seated = figureMarkerPosition(100, 128, ADULT, true)
  assert.ok(Math.abs((seated.y - standing.y) - drop) < 1e-9, 'the seated marker moves by the seat drop')
  assert.equal(seated.z, standing.z, 'the procedural body is not pushed forward or back when seated')
  assert.ok(seated.y > SEAT_TOP_Y, 'the chest marker stays above the couch top')
})

test('seated procedural child drops by its own amount, not the adult one', () => {
  assert.notEqual(proceduralSeatDrop(CHILD), proceduralSeatDrop(ADULT))
  const standing = figureMarkerPosition(100, 185, CHILD, false)
  const seated = figureMarkerPosition(100, 185, CHILD, true)
  assert.ok(Math.abs((seated.y - standing.y) - proceduralSeatDrop(CHILD)) < 1e-9)
})

test('character markers: with no offsets the standing marker is unchanged', () => {
  const p = characterMarkerPosition(100, 128, 1)
  assert.ok(Math.abs(p.y - (-1.9 + (0.82 + 1.9))) < 1e-9, 'chest height on the adult frame')
  assert.ok(Math.abs(p.z - 0.32) < 1e-9)
})

test('character markers: the seated offsets move the marker with the holder', () => {
  const hip = 0.06
  const s = 0.68
  const dy = seatedHolderY({ userData: { hipHeight: hip } }, s) - CHARACTER_FEET_Y * (1 - s)
  const dz = seatedHolderZ(s)
  const standing = characterMarkerPosition(100, 185, s)
  const seated = characterMarkerPosition(100, 185, s, dy, dz)
  assert.ok(Math.abs((seated.y - standing.y) - dy) < 1e-9)
  assert.ok(Math.abs((seated.z - standing.z) - dz) < 1e-9)
})

test('seated character: the hip joint lands on the seat height for an adult and a child', () => {
  for (const s of [1, 0.68]) {
    const hip = 0.06
    const hipWorld = seatedHolderY({ userData: { hipHeight: hip } }, s) + s * hip
    assert.ok(Math.abs(hipWorld - SEAT_HIP_Y) < 1e-9, `hip at seat height for scale ${s}`)
  }
})

test('seated character: a child is moved back so its knee keeps the adult depth', () => {
  assert.equal(seatedHolderZ(1), 0, 'an adult is not moved')
  assert.ok(seatedHolderZ(0.68) > 0, 'a child is moved back')
})

// Round 5: the knee depth comes from each rig's skeleton. Measured with audit/scripts/measure-rig.mjs:
// Mixamo male knee 0.824, Mixamo female knee 0.694. Whatever the rig, the knee must land at SEAT_KNEE_Z.
test('seated character: each rig\'s knee lands at the same depth, adult or child', () => {
  for (const kneeZ of [0.824, 0.694]) {
    for (const s of [1, 0.68]) {
      const kneeWorld = s * kneeZ + seatedHolderZ(s, kneeZ)
      assert.ok(Math.abs(kneeWorld - SEAT_KNEE_Z) < 1e-9, `knee ${kneeZ} at scale ${s} sits at ${kneeWorld}`)
    }
  }
  assert.ok(Math.abs(seatedHolderZ(1, 0.694) - 0.126) < 1e-9, 'the female rig is moved forward by its shallower knee')
})
