// Visible signs on the 3D body: decals (small painted discs on the skin), and posture changes
// (arched back, drooping head, shaking). Everything is built in code from canvas textures and
// the case data. No files, no blob: URLs, no WebAssembly. Plans come from src/engine/body.js.
import * as THREE from 'three'

// Paint colour of each decal cue, as rgb. Kept close to how the sign looks on a real body.
const DECAL_RGB = {
  roseSpots: '200,72,82',
  purpura: '96,44,118',
  sweat: '236,246,252',
  sunkenEyes: '74,58,72',
  neckNodes: '118,78,68',
  bullNeck: '150,104,92',
  mottle: '62,92,152',
  burn: '34,22,16',
  discharge: '150,182,72',
  redPatch: '196,42,40',
  tent: '122,82,70',
  grin: '92,52,52',
}

// Soft blob with a hard-ish core, used for most cues.
function paintBlob(ctx, rgb, S) {
  const g = ctx.createRadialGradient(S / 2, S / 2, 4, S / 2, S / 2, S / 2 - 2)
  g.addColorStop(0, `rgba(${rgb},0.95)`)
  g.addColorStop(0.55, `rgba(${rgb},0.6)`)
  g.addColorStop(1, `rgba(${rgb},0)`)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, S, S)
}

// Fixed pattern of blobs, so the same case always paints the same marbling.
function paintMottle(ctx, rgb, S) {
  let seed = 7
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
  for (let i = 0; i < 16; i++) {
    const x = S * (0.15 + 0.7 * rnd())
    const y = S * (0.15 + 0.7 * rnd())
    const r = S * (0.08 + 0.12 * rnd())
    const g = ctx.createRadialGradient(x, y, 1, x, y, r)
    g.addColorStop(0, `rgba(${rgb},0.55)`)
    g.addColorStop(1, `rgba(${rgb},0)`)
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }
}

// Irregular dark patch with a ragged edge.
function paintBurn(ctx, rgb, S) {
  ctx.fillStyle = `rgba(${rgb},0.9)`
  const offs = [[0, 0, 30], [-18, 8, 20], [16, -10, 22], [10, 18, 18], [-12, -16, 16], [24, 10, 14]]
  for (const [dx, dy, r] of offs) {
    ctx.beginPath()
    ctx.arc(S / 2 + dx, S / 2 + dy, r, 0, Math.PI * 2)
    ctx.fill()
  }
}

// Two fold lines where the skin is pinched and stays up.
function paintTent(ctx, rgb, S) {
  ctx.strokeStyle = `rgba(${rgb},0.85)`
  ctx.lineWidth = 6
  ctx.lineCap = 'round'
  for (const dy of [-10, 10]) {
    ctx.beginPath()
    ctx.moveTo(S * 0.2, S / 2 + dy)
    ctx.quadraticCurveTo(S / 2, S / 2 + dy - 18, S * 0.8, S / 2 + dy)
    ctx.stroke()
  }
}

// Two short lines at the corners of the mouth, for the tight grin.
function paintGrin(ctx, rgb, S) {
  ctx.strokeStyle = `rgba(${rgb},0.9)`
  ctx.lineWidth = 7
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(S * 0.15, S * 0.5)
  ctx.lineTo(S * 0.85, S * 0.5)
  ctx.stroke()
}

const PAINTERS = { mottle: paintMottle, burn: paintBurn, tent: paintTent, grin: paintGrin }

// A square canvas texture for one decal kind. Returns null without a DOM (tests, server).
export function decalTexture(kind) {
  if (typeof document === 'undefined') return null
  const rgb = DECAL_RGB[kind]
  if (!rgb) return null
  const S = 128
  const c = document.createElement('canvas')
  c.width = S
  c.height = S
  const ctx = c.getContext('2d')
  if (!ctx) return null
  if (PAINTERS[kind]) PAINTERS[kind](ctx, rgb, S)
  else paintBlob(ctx, rgb, S)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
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
// point of a flat-figure point (used only as a guide for the raycast). Each decal is a disc with a
// canvas texture, laid on the surface and nudged off it so it does not flicker. Returns a group
// and a dispose function.
export function buildDecals(target, plan, markerPoint) {
  const group = new THREE.Group()
  group.name = 'sign-decals'
  const textures = new Map()
  if (!target || !plan || !plan.length) return { group, dispose: () => {} }
  let top = target
  while (top.parent) top = top.parent
  top.updateMatrixWorld(true)
  for (const item of plan) {
    if (!textures.has(item.kind)) textures.set(item.kind, decalTexture(item.kind))
    const map = textures.get(item.kind)
    if (!map) continue
    for (const [x, y] of item.points) {
      const p = markerPoint(x, y)
      const hit = surfaceAt(target, p.x, p.y)
      if (!hit) continue
      const normal = hit.face
        ? hit.face.normal.clone().transformDirection(hit.object.matrixWorld)
        : new THREE.Vector3(0, 0, 1)
      const disc = new THREE.Mesh(
        new THREE.CircleGeometry(item.size, 24),
        new THREE.MeshBasicMaterial({
          map,
          transparent: true,
          opacity: item.opacity,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -4,
          polygonOffsetUnits: -4,
        }),
      )
      disc.name = `decal-${item.kind}`
      disc.position.copy(hit.point).addScaledVector(normal, 0.004)
      disc.lookAt(hit.point.clone().add(normal))
      group.add(disc)
    }
  }
  const dispose = () => {
    group.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose() } })
    for (const t of textures.values()) if (t) t.dispose()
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
