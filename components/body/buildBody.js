// Procedural body for the causal player, built in code only. Every shape is either a ring loft
// (a smooth tube with elliptical rings, for torso, neck, limbs, shirt and trousers), a scaled
// sphere (head, hands, feet, features) or a small primitive. No model file, image, texture
// file or loader is used. Coordinates are adult body units (about 1 unit = 0.47 m, feet near
// y = -1.9, crown near y = 1.92). Child and female variants come from figureProportions().
import * as THREE from 'three'
import { figureProportions, ADULT_BODY } from '../../src/engine/body.js'

export const PALETTE = Object.freeze({
  skin: '#d9a783',
  hairMale: '#2b2019',
  hairFemale: '#2a1c16',
  shirt: '#2f7f8c',
  trousers: '#33405a',
  shoe: '#1d2230',
  white: '#f2efe8',
  iris: '#2d2a33',
  lip: '#9b5b52',
})

const PIVOT = 0.7 // chest breathing pivot (absolute body units)
const CHIN = ADULT_BODY.chinY
const SHOULDER_X = 0.37
const SHOULDER_Y = 1.18
const HIP_X = 0.155

// Smooth tube made from elliptical rings, ordered top to bottom. Rings are joined with two
// triangles per segment and closed with flat caps (separate vertices, so the rim stays crisp).
export function ringLoft(rings, segments = 28) {
  const sorted = [...rings].sort((a, b) => b.y - a.y)
  const n = sorted.length
  const positions = []
  const indices = []
  const ringPoint = (r, i) => {
    const a = (i / segments) * Math.PI * 2
    return [(r.cx || 0) + Math.cos(a) * r.rx, r.y, (r.cz || 0) + Math.sin(a) * r.rz]
  }
  for (const r of sorted) for (let i = 0; i < segments; i++) positions.push(...ringPoint(r, i))
  for (let j = 0; j < n - 1; j++) {
    for (let i = 0; i < segments; i++) {
      const i2 = (i + 1) % segments
      const a = j * segments + i
      const b = j * segments + i2
      const c = (j + 1) * segments + i
      const d = (j + 1) * segments + i2
      indices.push(a, b, c, b, d, c)
    }
  }
  const cap = (r, top) => {
    const base = positions.length / 3
    positions.push(r.cx || 0, r.y, r.cz || 0)
    for (let i = 0; i < segments; i++) positions.push(...ringPoint(r, i))
    for (let i = 0; i < segments; i++) {
      const p1 = base + 1 + i
      const p2 = base + 1 + ((i + 1) % segments)
      if (top) indices.push(base, p2, p1)
      else indices.push(base, p1, p2)
    }
  }
  cap(sorted[0], true)
  cap(sorted[n - 1], false)
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  g.setIndex(indices)
  g.computeVertexNormals()
  return g
}

function ellipsoid(rx, ry, rz, material, pos = [0, 0, 0], rot = null, name) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), material)
  mesh.scale.set(rx, ry, rz)
  mesh.position.set(pos[0], pos[1], pos[2])
  if (rot) mesh.rotation.set(rot[0], rot[1], rot[2])
  if (name) mesh.name = name
  return mesh
}

function mesh(geometry, material, name) {
  const m = new THREE.Mesh(geometry, material)
  if (name) m.name = name
  return m
}

function materials(P) {
  const std = (color, roughness, extra) => new THREE.MeshStandardMaterial({ color, roughness, metalness: 0, ...extra })
  return {
    skin: std(PALETTE.skin, 0.5),
    hair: std(P.female ? PALETTE.hairFemale : PALETTE.hairMale, 0.75),
    shirt: std(PALETTE.shirt, 0.72),
    trousers: std(PALETTE.trousers, 0.8),
    shoe: std(PALETTE.shoe, 0.45),
    white: std(PALETTE.white, 0.3),
    iris: std(PALETTE.iris, 0.25),
    lip: std(PALETTE.lip, 0.45),
  }
}

// Torso rings in absolute body units. Female and child variants adjust width only.
function torsoRings(P) {
  const base = [
    { y: 1.26, rx: 0.22, rz: 0.13 },
    { y: 1.2, rx: 0.33, rz: 0.155 },
    { y: 1.1, rx: 0.36, rz: 0.19 },
    { y: 0.92, rx: 0.345, rz: 0.19 },
    { y: 0.7, rx: 0.32, rz: 0.17 },
    { y: 0.46, rx: 0.285, rz: 0.15 },
    { y: 0.24, rx: 0.31, rz: 0.165 },
    { y: 0.06, rx: 0.345, rz: 0.18 },
    { y: -0.1, rx: 0.31, rz: 0.165 },
  ]
  return base.map(r => {
    const f = r.y >= 1.1 ? P.shoulder : r.y < 0.3 ? P.hip : P.chest
    return { y: r.y, rx: r.rx * f, rz: r.rz }
  })
}

function legRings(side, P) {
  const cx = side * HIP_X
  const f = P.hip
  return [
    { y: 0.03, rx: 0.175 * f, rz: 0.165, cx },
    { y: -0.2, rx: 0.17, rz: 0.16, cx },
    { y: -0.55, rx: 0.14, rz: 0.14, cx },
    { y: -0.85, rx: 0.115, rz: 0.115, cx },
    { y: -1.0, rx: 0.118, rz: 0.118, cx },
    { y: -1.2, rx: 0.125, rz: 0.125, cx },
    { y: -1.42, rx: 0.1, rz: 0.102, cx },
    { y: -1.6, rx: 0.078, rz: 0.08, cx },
  ]
}

function buildHead(m, P) {
  const head = new THREE.Group()
  head.name = 'head'
  // The head pivots at the chin, so a larger child head grows upward and the neck stays put.
  head.position.set(0, CHIN, 0)
  head.scale.setScalar(P.headScale)
  const rel = y => y - CHIN
  head.add(ellipsoid(0.155, 0.2, 0.19, m.skin, [0, rel(1.72), 0], null, 'cranium'))
  head.add(ellipsoid(0.125, 0.16, 0.15, m.skin, [0, rel(1.56), 0.02], null, 'jaw'))
  head.add(ellipsoid(0.03, 0.055, 0.035, m.skin, [-0.155, rel(1.69), 0], null, 'ear-l'))
  head.add(ellipsoid(0.03, 0.055, 0.035, m.skin, [0.155, rel(1.69), 0], null, 'ear-r'))
  const nose = mesh(new THREE.ConeGeometry(0.03, 0.075, 14), m.skin, 'nose')
  nose.position.set(0, rel(1.665), 0.2)
  nose.rotation.x = Math.PI / 2
  head.add(nose)
  for (const s of [-1, 1]) {
    head.add(ellipsoid(0.028, 0.017, 0.012, m.white, [s * 0.058, rel(1.72), 0.165], null, `eye-${s < 0 ? 'l' : 'r'}`))
    head.add(ellipsoid(0.012, 0.012, 0.01, m.iris, [s * 0.058, rel(1.72), 0.18], null, `iris-${s < 0 ? 'l' : 'r'}`))
    const brow = mesh(new THREE.BoxGeometry(0.05, 0.011, 0.012), m.hair, `brow-${s < 0 ? 'l' : 'r'}`)
    brow.position.set(s * 0.058, rel(1.77), 0.168)
    brow.rotation.z = -s * 0.12
    head.add(brow)
  }
  const mouth = mesh(new THREE.BoxGeometry(0.045, 0.008, 0.01), m.lip, 'mouth')
  mouth.position.set(0, rel(1.5), 0.16)
  head.add(mouth)
  // Hair: a dome that ends at the hairline. Female hair adds a volume behind the head to the shoulders.
  const dome = new THREE.SphereGeometry(1, 32, 18, 0, Math.PI * 2, 0, Math.PI * 0.42)
  const hair = mesh(dome, m.hair, 'hair-cap')
  hair.scale.set(0.168, 0.21, 0.2)
  hair.position.set(0, rel(1.79), -0.005)
  head.add(hair)
  if (P.female) {
    const back = new THREE.SphereGeometry(1, 28, 18, Math.PI * 0.85, Math.PI * 1.3, Math.PI * 0.2, Math.PI * 0.6)
    const volume = mesh(back, m.hair, 'hair-back')
    volume.scale.set(0.18, 0.34, 0.16)
    volume.position.set(0, rel(1.5), -0.06)
    head.add(volume)
  }
  return head
}

function buildArm(side, m, P) {
  const shoulder = new THREE.Group()
  shoulder.name = side < 0 ? 'arm-l' : 'arm-r'
  shoulder.position.set(side * SHOULDER_X, SHOULDER_Y, 0)
  shoulder.rotation.z = side * 0.1
  shoulder.add(ellipsoid(0.105, 0.1, 0.1, m.shirt, [0, 0, 0]))
  const sleeve = ringLoft([
    { y: 0.02, rx: 0.112, rz: 0.112 },
    { y: -0.2, rx: 0.108, rz: 0.108 },
    { y: -0.36, rx: 0.1, rz: 0.1 },
    { y: -0.42, rx: 0.094, rz: 0.094 },
  ])
  shoulder.add(mesh(sleeve, m.shirt, 'sleeve'))
  const upper = ringLoft([
    { y: 0.0, rx: 0.09, rz: 0.09 },
    { y: -0.2, rx: 0.085, rz: 0.085 },
    { y: -0.4, rx: 0.072, rz: 0.072 },
    { y: -0.6, rx: 0.062, rz: 0.062 },
  ])
  shoulder.add(mesh(upper, m.skin, 'upper-arm'))
  const elbow = new THREE.Group()
  elbow.position.set(0, -0.6, 0)
  elbow.rotation.x = 0.12
  const forearm = ringLoft([
    { y: 0.0, rx: 0.062, rz: 0.064 },
    { y: -0.15, rx: 0.068, rz: 0.07 },
    { y: -0.35, rx: 0.058, rz: 0.06 },
    { y: -0.5, rx: 0.046, rz: 0.047 },
    { y: -0.56, rx: 0.042, rz: 0.042 },
  ])
  elbow.add(mesh(forearm, m.skin, 'forearm'))
  const hand = new THREE.Group()
  hand.name = 'hand'
  hand.position.set(0, -0.56, 0)
  hand.add(ellipsoid(0.052, 0.075, 0.028, m.skin, [0, -0.08, 0]))
  hand.add(ellipsoid(0.046, 0.07, 0.024, m.skin, [0, -0.22, 0]))
  hand.add(ellipsoid(0.024, 0.05, 0.024, m.skin, [side * 0.045, -0.1, 0.012], [0, 0, -side * 0.35]))
  elbow.add(hand)
  shoulder.add(elbow)
  return shoulder
}

// Builds the full figure for a variant. Returns the root plus the parts that animate.
export function buildFigure(variant = {}, extras = {}) {
  const P = figureProportions(variant)
  const m = materials(P)
  const root = new THREE.Group()
  root.name = 'figure'
  root.position.y = -P.centerY

  const body = new THREE.Group()
  body.scale.setScalar(P.scale)
  root.add(body)

  // Lower body: trousers from the hips down, shoes and ankles. Stays still.
  const pelvis = torsoRings(P).filter(r => r.y <= 0.06)
  body.add(mesh(ringLoft(pelvis), m.trousers, 'pelvis'))
  for (const side of [-1, 1]) {
    const name = side < 0 ? 'leg-l' : 'leg-r'
    body.add(mesh(ringLoft(legRings(side, P)), m.trousers, name))
    body.add(mesh(ringLoft([
      { y: -1.58, rx: 0.075, rz: 0.078, cx: side * HIP_X },
      { y: -1.8, rx: 0.066, rz: 0.07, cx: side * HIP_X },
    ]), m.skin, `ankle-${side < 0 ? 'l' : 'r'}`))
    body.add(ellipsoid(0.085, 0.065, 0.17, m.shoe, [side * HIP_X, -1.84, 0.06], null, `shoe-${side < 0 ? 'l' : 'r'}`))
  }

  // Upper body: shirt, neck, head, arms. Breathing and the idle sway act on this group.
  const upper = new THREE.Group()
  upper.name = 'upper'
  upper.position.y = PIVOT
  body.add(upper)
  const shirtRings = torsoRings(P).filter(r => r.y >= 0.06).map(r => ({ y: r.y - PIVOT, rx: r.rx + 0.022, rz: r.rz + 0.02 }))
  upper.add(mesh(ringLoft(shirtRings), m.shirt, 'shirt'))
  const neck = ringLoft([
    { y: 1.14 - PIVOT, rx: 0.13, rz: 0.125 },
    { y: 1.3 - PIVOT, rx: 0.085, rz: 0.09 },
    { y: 1.47 - PIVOT, rx: 0.078, rz: 0.082 },
  ])
  upper.add(mesh(neck, m.skin, 'neck'))
  const head = buildHead(m, P)
  head.position.y -= PIVOT
  upper.add(head)
  const armL = buildArm(-1, m, P)
  const armR = buildArm(1, m, P)
  armL.position.y -= PIVOT
  armR.position.y -= PIVOT
  upper.add(armL, armR)

  // Contact shadow under the feet, painted by the caller's texture when given.
  if (extras.shadowTexture) {
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.25 * P.scale / 0.56 * (P.child ? 0.8 : 1), 0.5),
      new THREE.MeshBasicMaterial({ map: extras.shadowTexture, transparent: true, depthWrite: false, opacity: 0.85 }),
    )
    shadow.rotation.x = -Math.PI / 2
    shadow.position.set(0, P.feetY - 0.01, 0)
    shadow.name = 'contact-shadow'
    root.add(shadow)
  }

  const allMaterials = Object.values(m)
  return { root, body, upper, head, armL, armR, figure: P, materials: allMaterials }
}

// Free every geometry and material the figure created (called when the view unmounts).
export function disposeFigure(built) {
  if (!built || !built.root) return
  built.root.traverse(o => {
    if (o.geometry) o.geometry.dispose()
  })
  for (const mat of built.materials || []) mat.dispose()
}
