// Visible signs on the 3D body: decals (flat coloured discs laid on the skin), and posture changes
// (arched back, drooping head, shaking). Everything is built in code from the case data. No files, no
// blob: URLs, no WebAssembly, no canvas textures. Plans come from src/engine/body.js.
import * as THREE from 'three'
import { boneKey } from './characterPose.js'

// Each decal cue is a stack of flat, solid-colour layers, drawn from the outside in. A layer is
// { r, o, c } for a disc (radius r as a share of the cue size, opacity o, colour c as hex), or
// { w, h, dy } for a thin bar (width w and height h as shares of the size, dy moves it down). dx and dy
// on a disc move it across the cue, as shares of the size: used for a gloss highlight. Solid layers
// are bold on purpose, so a cue reads at a glance on the small figure.
// One matte, ragged zone of a non-burn cue: radius r, opacity o, colour c, moved by dx and dy (shares of the size).
function zone(r, o, c, dx = 0, dy = 0) {
  return { r, o, c, dx, dy, blob: true, matte: true }
}

const LAYERS = {
  // Cheek flush: a pale outer flush, a deeper red zone and a darker core, each with its own ragged edge.
  flush: [zone(1, 0.42, 0xec8a80), zone(0.7, 0.55, 0xe2453e, 0.08, -0.04), zone(0.42, 0.62, 0xc8322c, -0.1, 0.05)],
  // Sweat beads: a pale wet halo, a white matte bead and a smaller bead beside it. No shine.
  sweat: [zone(1, 0.5, 0xa9d9ee), zone(0.6, 0.9, 0xe9f7ff), zone(0.3, 0.95, 0xffffff, -0.12, 0.15)],
  // Shivering: pale vibration lines (three short bars stacked), drawn over the chest and neck.
  shiver: [{ w: 3.4, h: 0.42, dy: -0.9, c: 0xa8dcff, o: 0.95 }, { w: 3.4, h: 0.42, dy: 0, c: 0xd8f0ff, o: 0.95 }, { w: 3.4, h: 0.42, dy: 0.9, c: 0xa8dcff, o: 0.95 }],
  // A burn, drawn as several matte zones inside one irregular patch: a red heat flush around it, a
  // blister (a darker rim with a pale fluid centre), dead skin (dark brown and charred black), and a
  // pale peeling flake. Each zone has its own ragged outline. Each point gets its own seeded turn.
  burn: [
    { r: 1, o: 0.7, c: 0xb8392f, blob: true, matte: true },
    { r: 0.42, o: 0.95, c: 0xc98f5c, dx: -0.4, dy: 0.3, blob: true, matte: true },
    { r: 0.32, o: 0.95, c: 0xf0e2b4, dx: -0.4, dy: 0.3, blob: true, matte: true },
    { r: 0.4, o: 0.95, c: 0x3a2619, dx: 0.4, dy: -0.25, blob: true, matte: true },
    { r: 0.22, o: 0.98, c: 0x161010, dx: 0.45, dy: -0.3, blob: true, matte: true },
    { r: 0.2, o: 0.85, c: 0xdcc6a8, dx: 0, dy: -0.6, blob: true, matte: true },
  ],
  // Blue-green wet discharge (weeping) on the burn: a teal spot with a darker centre.
  discharge: [
    { r: 0.5, o: 0.75, c: 0x6aa89a, blob: true, matte: true },
    { r: 0.28, o: 0.9, c: 0x2f6f6a, dx: 0.1, dy: 0.1, blob: true, matte: true },
  ],
  // Hot red swelling on the arm: a dome with a darker rim, a brighter top and a lighter crown.
  redPatch: [zone(1, 0.78, 0x9e1f22), zone(0.8, 0.85, 0xc8282a, 0, 0.04), zone(0.5, 0.9, 0xe0453f, 0.05, 0.08)],
  // The pus head of an abscess: a pale yellow-white centre drawn over the red dome.
  pusHead: [zone(0.34, 0.95, 0xf2e6a0), zone(0.16, 0.98, 0xf5d24a, 0.05, 0.05)],
  // Rose spots: small pink-red spots with a paler centre.
  roseSpots: [zone(1, 0.9, 0xd0485a), zone(0.55, 0.95, 0xf0939c, -0.15, 0.12)],
  // Purpura: a larger dark bruise (ecchymosis) with scattered pinpoint petechiae around it. Solid purple-red, no shine.
  purpura: [
    zone(1.1, 0.35, 0x7a3e8a),
    zone(0.55, 0.8, 0x5e2c7a, -0.5, 0.2),
    zone(0.3, 0.95, 0x4a1f63, 0.45, -0.35),
    zone(0.22, 0.95, 0x4a1f63, -0.3, -0.55),
    zone(0.2, 0.95, 0x4a1f63, 0.55, 0.5),
  ],
  // Dark hollows under the eyes: a wide dark shadow with a deeper core.
  sunkenEyes: [zone(1, 0.6, 0x5a4658), zone(0.6, 0.78, 0x3e2e44, 0.1, -0.08), zone(0.3, 0.8, 0x2a1f30, -0.05, -0.1)],
  neckNodes: [zone(1, 0.78, 0x7a4c40), zone(0.6, 0.9, 0x946052, 0.1, 0.1)],
  bullNeck: [zone(1, 0.5, 0x8c5c50), zone(0.7, 0.6, 0xa0706a, 0, 0.1)],
  // Blotchy, marbled skin: patches of blue-grey and mauve, each a different size.
  mottle: [zone(1, 0.35, 0x4d6aa0), zone(0.55, 0.45, 0x5a7cb8, 0.25, -0.1), zone(0.4, 0.4, 0x6b4e9a, -0.3, 0.2)],
  tent: [zone(1, 0.7, 0x7a5246), zone(0.5, 0.85, 0x5e3c32, 0.05, -0.05)],
  // A fixed grin: a thin, dark drawn-back mouth line with a band of pale teeth under it (flat bars, not a disc).
  grin: [{ w: 2.6, h: 0.3, dy: 0, c: 0x5c3434, o: 0.95 }, { w: 1.9, h: 0.14, dy: 0.1, c: 0xe9e2d0, o: 0.98 }],
  // A grey membrane across the back of the throat, seen with the mouth open: a grey-white patch with a darker edge.
  membrane: [zone(1, 0.85, 0xb9b6aa), zone(0.6, 0.9, 0x8e8a80, 0.1, -0.1)],
}

// A small seeded random number source (mulberry32), so the same case always gets the same patch.
function seededRandom(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// A ragged, irregular outline of radius r: ten points around the circle, each pulled in or out a little.
function blobGeometry(r, rnd) {
  const shape = new THREE.Shape()
  const n = 10
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    const k = r * (0.76 + 0.3 * rnd())
    if (i === 0) shape.moveTo(Math.cos(a) * k, Math.sin(a) * k)
    else shape.lineTo(Math.cos(a) * k, Math.sin(a) * k)
  }
  shape.closePath()
  return new THREE.ShapeGeometry(shape)
}

// Radius of a disc layer and the size of a bar layer, in world units for a cue of the given size.
function layerGeometry(layer, size, rnd) {
  if (layer.w) return new THREE.PlaneGeometry(layer.w * size, layer.h * size)
  if (layer.blob) return blobGeometry(layer.r * size, rnd)
  return new THREE.CircleGeometry(layer.r * size, 24)
}

// A matte layer is lit like the skin and has no shine. Other layers are flat colour, as before.
function layerMaterial(layer, opacity, polygonOffset) {
  const common = {
    color: layer.c,
    transparent: true,
    opacity,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: polygonOffset,
    polygonOffsetUnits: polygonOffset,
    side: THREE.DoubleSide,
  }
  if (layer.matte) return new THREE.MeshStandardMaterial({ ...common, roughness: 1, metalness: 0 })
  return new THREE.MeshBasicMaterial(common)
}

// A stable number from a text, used to seed each decal's layout.
function hashText(text) {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619)
  return h >>> 0
}

// Solid-colour decal for a kind, as a list of layers. Unknown kinds give nothing.
export function decalLayers(kind) {
  return LAYERS[kind] || []
}

// Kept for the tests: decals are flat solid colours now, so there is no texture to make.
export function decalTexture(kind) {
  return null
}

// Finds the skin (or clothing) surface the viewer sees at a flat-figure point. The ray comes from
// in front of the body and the first thing it hits is the surface.
const RAY_START_Z = 8
export function surfaceAt(target, x, y) {
  const ray = new THREE.Raycaster(new THREE.Vector3(x, y, RAY_START_Z), new THREE.Vector3(0, 0, -1))
  const hits = ray.intersectObject(target, true)
  return hits.length ? hits[0] : null
}

// Paints the decals on the body. plan comes from decalPlan(); markerPoint(x, y) gives the 3D
// point of a flat-figure point (used only as a guide for the raycast). Each decal is a stack of flat
// layers laid on the surface and nudged off it, so it does not flicker. Returns a group and a dispose
// function.
export function buildDecals(target, plan, markerPoint) {
  const group = new THREE.Group()
  group.name = 'sign-decals'
  if (!target || !plan || !plan.length) return { group, dispose: () => {} }
  let top = target
  while (top.parent) top = top.parent
  top.updateMatrixWorld(true)
  // A skinned mesh only has its bone matrices after the skeleton is updated (a render does it). The
  // ray test reads those matrices, so update them here, or the character takes no hits before the first frame.
  target.traverse(o => { if (o.isSkinnedMesh && o.skeleton) { o.skeleton.update(); o.computeBoundingBox(); o.computeBoundingSphere() } })
  plan.forEach((item, order) => {
    const layers = decalLayers(item.kind)
    if (!layers.length) return
    const seed = hashText(item.kind)
    item.points.forEach(([x, y], index) => {
      const p = markerPoint(x, y)
      const hit = surfaceAt(target, p.x, p.y)
      if (!hit) return
      const normal = hit.face
        ? hit.face.normal.clone().transformDirection(hit.object.matrixWorld)
        : new THREE.Vector3(0, 0, 1)
      // Each point gets its own seeded layout: the outlines and a turn of the whole patch differ from point to point.
      const rnd = seededRandom((seed + index * 7919) >>> 0)
      // Each point is a small holder at the skin, facing out. Its layers sit a hair apart in front of it.
      const holder = new THREE.Group()
      holder.name = `decal-${item.kind}`
      holder.position.copy(hit.point).addScaledVector(normal, 0.006)
      holder.lookAt(hit.point.clone().add(normal))
      // Only the ragged patches are turned, so the flat marks (flush, shiver bars) keep their set orientation.
      if (layers.some(l => l.blob)) holder.rotateZ(rnd() * Math.PI * 2)
      // A later cue in the plan sits on top of an earlier one at the same point (a pus head on a swelling).
      layers.forEach((layer, i) => {
        const mat = layerMaterial(layer, Math.min(1, layer.o * item.opacity + 0.15), -4 - 2 * i - 3 * order)
        const mesh = new THREE.Mesh(layerGeometry(layer, item.size, rnd), mat)
        mesh.position.set((layer.dx || 0) * item.size, (layer.dy || 0) * item.size, 0.001 * i)
        mesh.renderOrder = 10 + 8 * order + i
        holder.add(mesh)
      })
      group.add(holder)
    })
  })
  const dispose = () => {
    group.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose() } })
    group.removeFromParent()
  }
  return { group, dispose }
}

// The trunk angle of a pose, in radians: positive leans forward (guarding), negative arches back.
export function trunkAngle(pose) {
  return pose ? (pose.lean || 0) - (pose.arch || 0) : 0
}

// Applies the posture plan to a loaded character (after breatheCharacter has set the spine). The
// trunk angle is shared out over the spine bones; the slump nods the head forward. All are small,
// so the body still reads as a person.
const X_AXIS = new THREE.Vector3(1, 0, 0)
export function applyCharacterPosture(object3d, pose) {
  if (!object3d || !object3d.userData || !pose) return
  const { spineBones = [], headBones = [] } = object3d.userData
  const angle = trunkAngle(pose)
  if (angle && spineBones.length) {
    const q = new THREE.Quaternion().setFromAxisAngle(X_AXIS, angle / spineBones.length)
    for (const { bone } of spineBones) bone.quaternion.multiply(q)
  }
  if (pose.slump) {
    const q = new THREE.Quaternion().setFromAxisAngle(X_AXIS, pose.slump)
    for (const { bone } of headBones) bone.quaternion.multiply(q)
  }
}

// Shaking: a small side-to-side movement of the whole figure, quick enough to read as a shiver.
export function shiverOffset(pose, t) {
  return pose && pose.shiver ? pose.shiver * Math.sin(t * 38) : 0
}

// Arm poses for the procedural body. belly: both hands over the abdomen, elbows out and forward. flank:
// the patient's right hand on the flank (the right arm is the one on the viewer's left, side -1).
// Angles are in radians; the shoulder group turns forward (negative x) and inward, the elbow bends
// the forearm forward. Any other case hangs the arms with the idle drift. Called every frame.
const ARM_POSE = Object.freeze({
  belly: Object.freeze({ shoulder: -0.45, inward: 0.3, elbow: -1.25 }),
  flank: Object.freeze({ shoulder: -0.2, inward: 0.15, elbow: -1.0 }),
})
export function poseArms(built, arms, t = 0, reduceMotion = false) {
  if (!built) return
  for (const side of [-1, 1]) {
    const shoulder = side < 0 ? built.armL : built.armR
    const elbow = shoulder && shoulder.getObjectByName('elbow')
    if (!shoulder || !elbow) continue
    const p = arms === 'belly' ? ARM_POSE.belly : (arms === 'flank' && side < 0 ? ARM_POSE.flank : null)
    if (p) {
      shoulder.rotation.set(p.shoulder, 0, -side * p.inward)
      elbow.rotation.x = p.elbow
      continue
    }
    const idle = reduceMotion ? 0 : -side * 0.02 * Math.sin(t * 0.6)
    shoulder.rotation.set(idle, 0, side * 0.1)
    elbow.rotation.x = 0.12
  }
}

// Arm poses for a loaded Mixamo character. prepareCharacter() stores the arm bones after they hang down
// (userData.armBones); each call starts from those and then turns the arms to the pose. arms: 'belly',
// 'flank' (patient's right arm only) or null (hang). The arm side comes from the forearm direction, as
// in armsDown(): the patient's right arm is the one on the viewer's left (world x below zero).
const CHAR_ARM_TARGET = Object.freeze({
  belly: Object.freeze({ upper: [-0.1, -0.8, 0.45], fore: [0.45, -0.3, 0.85] }),
  flank: Object.freeze({ upper: [0.2, -0.75, 0.5], fore: [0.7, -0.2, 0.5] }),
})
export function poseCharacterArms(object3d, arms) {
  const bones = object3d && object3d.userData && object3d.userData.armBones
  if (!bones || !bones.length) return object3d
  for (const { bone, base } of bones) bone.quaternion.copy(base)
  object3d.updateMatrixWorld(true)
  if (!arms || !CHAR_ARM_TARGET[arms]) return object3d
  const target = CHAR_ARM_TARGET[arms]
  const all = []
  object3d.traverse(o => { if (o.isBone) all.push(o) })
  const turnTo = (bone, from, to) => {
    bone.updateMatrixWorld(true)
    const worldQ = bone.getWorldQuaternion(new THREE.Quaternion())
    const newWorldQ = new THREE.Quaternion().setFromUnitVectors(from, to).multiply(worldQ)
    const parentQ = bone.parent.getWorldQuaternion(new THREE.Quaternion())
    bone.quaternion.copy(parentQ.invert().multiply(newWorldQ))
    bone.updateMatrixWorld(true)
  }
  for (const [upperKey, foreKey] of [['LeftArm', 'LeftForeArm'], ['RightArm', 'RightForeArm']]) {
    for (const arm of all.filter(b => boneKey(b) === upperKey && b.parent)) {
      let fore = null
      arm.traverse(o => { if (!fore && o !== arm && o.isBone && boneKey(o) === foreKey) fore = o })
      if (!fore) continue
      let hand = null
      fore.traverse(o => { if (!hand && o !== fore && o.isBone && /Hand$/.test(boneKey(o))) hand = o })
      arm.updateMatrixWorld(true)
      const upperDir = fore.getWorldPosition(new THREE.Vector3()).sub(arm.getWorldPosition(new THREE.Vector3())).normalize()
      const side = upperDir.x >= 0 ? 1 : -1
      if (arms === 'flank' && side > 0) continue
      const inward = -side
      turnTo(arm, upperDir, new THREE.Vector3(inward * target.upper[0], target.upper[1], target.upper[2]).normalize())
      if (!hand) continue
      const foreDir = hand.getWorldPosition(new THREE.Vector3()).sub(fore.getWorldPosition(new THREE.Vector3())).normalize()
      turnTo(fore, foreDir, new THREE.Vector3(inward * target.fore[0], target.fore[1], target.fore[2]).normalize())
    }
  }
  return object3d
}
