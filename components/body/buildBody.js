// Procedural body for the causal player, built in code only. Every shape is one of: a ring loft
// (a smooth tube with elliptical rings, for torso, neck, limbs, gown and trousers), a scaled
// sphere (head, face features, hands, feet, decals) or a capsule (fingers). No model file, image,
// texture file or loader is used. Coordinates are adult body units (about 1 unit = 0.47 m, feet
// near y = -1.9, crown near y = 1.92). Child and female variants come from figureProportions().
// Visible signs add small visual cues (pale, flushed, sweaty, bluish, yellow, spots, sunken
// eyes, neck nodes, bull neck) through the `cues` option; see bodyCues() in src/engine/body.js.
import * as THREE from 'three'
import { figureProportions, ADULT_BODY } from '../../src/engine/body.js'

export const PALETTE = Object.freeze({
  skin: '#d6a27f',
  pallor: '#e6d5c8',
  blush: '#d9574f',
  jaundice: '#d8b44a',
  cyanosis: '#7d8bb5',
  hairMale: '#2b2019',
  hairFemale: '#2a1c16',
  gown: '#a9d3df',
  trousers: '#3b4a64',
  shoe: '#1d2230',
  sclera: '#efe9df',
  scleraJaundice: '#e8d46a',
  iris: '#4a3322',
  pupil: '#120d0b',
  lip: '#a25f57',
  lipCyanosis: '#4f4d7a',
  lipLine: '#6e3a35',
  rose: '#e0877a',
  purple: '#5b2a6e',
  sweat: '#e8f6ff',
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
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), material)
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

// The skin colour the cues ask for. Each cue is a small, plain shift toward a colour.
export function skinColorFor(cues = []) {
  const c = new THREE.Color(PALETTE.skin)
  if (cues.includes('pallor')) c.lerp(new THREE.Color(PALETTE.pallor), 0.45)
  if (cues.includes('flush')) c.lerp(new THREE.Color(PALETTE.blush), 0.12)
  if (cues.includes('jaundice')) c.lerp(new THREE.Color(PALETTE.jaundice), 0.35)
  if (cues.includes('cyanosis')) c.lerp(new THREE.Color(PALETTE.cyanosis), 0.2)
  return c
}

function materials(P, cues) {
  const std = (color, roughness, extra) => new THREE.MeshStandardMaterial({ color, roughness, metalness: 0, ...extra })
  const skinColor = skinColorFor(cues)
  // Skin: a soft sheen and a faint warm glow give a light, subsurface-like edge without textures.
  const skin = new THREE.MeshPhysicalMaterial({
    color: skinColor,
    roughness: 0.52,
    metalness: 0,
    sheen: 0.35,
    sheenRoughness: 0.45,
    sheenColor: new THREE.Color('#ffc9ae'),
    emissive: new THREE.Color('#2a1008'),
    emissiveIntensity: 0.12,
  })
  const shade = skinColor.clone().lerp(new THREE.Color('#000000'), 0.35)
  const sweat = new THREE.MeshPhysicalMaterial({
    color: PALETTE.sweat,
    roughness: 0.08,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    transparent: true,
    opacity: 0.85,
  })
  return {
    skin,
    skinShade: new THREE.MeshStandardMaterial({ color: shade, roughness: 0.6, metalness: 0 }),
    hair: std(P.female ? PALETTE.hairFemale : PALETTE.hairMale, 0.7),
    gown: std(PALETTE.gown, 0.85),
    trousers: std(PALETTE.trousers, 0.85),
    shoe: std(PALETTE.shoe, 0.45),
    sclera: std(cues.includes('jaundice') ? PALETTE.scleraJaundice : PALETTE.sclera, 0.25),
    iris: std(PALETTE.iris, 0.3),
    pupil: std(PALETTE.pupil, 0.2),
    lip: std(cues.includes('cyanosis') ? PALETTE.lipCyanosis : PALETTE.lip, 0.4),
    lipLine: std(PALETTE.lipLine, 0.5),
    sweat,
    blush: new THREE.MeshBasicMaterial({ color: PALETTE.blush, transparent: true, opacity: 0.32, depthWrite: false }),
    rose: std(PALETTE.rose, 0.6),
    purple: std(PALETTE.purple, 0.6),
    shadow: new THREE.ShadowMaterial({ opacity: 0.28 }),
  }
}

// Torso rings in absolute body units. Female and child variants adjust width only.
function torsoRings(P) {
  const base = [
    { y: 1.25, rx: 0.16, rz: 0.11 },
    { y: 1.2, rx: 0.31, rz: 0.15 },
    { y: 1.12, rx: 0.36, rz: 0.18 },
    { y: 1.0, rx: 0.36, rz: 0.195 },
    { y: 0.86, rx: 0.345, rz: 0.19 },
    { y: 0.7, rx: 0.315, rz: 0.17 },
    { y: 0.5, rx: 0.285, rz: 0.15 },
    { y: 0.32, rx: 0.3, rz: 0.158 },
    { y: 0.2, rx: 0.33, rz: 0.17 },
    { y: 0.06, rx: 0.345, rz: 0.18 },
    { y: -0.1, rx: 0.31, rz: 0.165 },
  ]
  return base.map(r => {
    const f = r.y >= 1.1 ? P.shoulder : r.y < 0.3 ? P.hip : P.chest
    return { y: r.y, rx: r.rx * f, rz: r.rz }
  })
}

// Front surface depth of the gown at height y (absolute body units), used to seat rose spots.
function gownFront(y, P) {
  const rings = torsoRings(P).filter(r => r.y >= 0.06).sort((a, b) => a.y - b.y)
  for (let i = 0; i < rings.length - 1; i++) {
    const a = rings[i]
    const b = rings[i + 1]
    if (y >= a.y && y <= b.y) return a.rz + ((y - a.y) / (b.y - a.y)) * (b.rz - a.rz) + 0.02
  }
  return rings[0].rz + 0.02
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

function buildHead(m, P, cues) {
  const head = new THREE.Group()
  head.name = 'head'
  // The head pivots at the chin, so a larger child head grows upward and the neck stays put.
  head.position.set(0, CHIN, 0)
  head.scale.setScalar(P.headScale)
  const r = y => y - CHIN
  const skin = m.skin
  // Skull and face: a rounded cranium, a jaw that narrows to the chin, cheeks and a brow ridge.
  head.add(ellipsoid(0.15, 0.2, 0.178, skin, [0, r(1.72), -0.01], null, 'cranium'))
  head.add(ellipsoid(0.118, 0.15, 0.13, skin, [0, r(1.56), 0.025], null, 'jaw'))
  head.add(ellipsoid(0.055, 0.045, 0.045, skin, [0, r(1.45), 0.13], null, 'chin'))
  for (const s of [-1, 1]) {
    const side = s < 0 ? 'l' : 'r'
    head.add(ellipsoid(0.042, 0.032, 0.03, skin, [s * 0.088, r(1.6), 0.105], null, `cheek-${side}`))
    head.add(ellipsoid(0.026, 0.05, 0.03, skin, [s * 0.148, r(1.685), -0.005], null, `ear-${side}`))
    head.add(ellipsoid(0.012, 0.03, 0.014, m.skinShade, [s * 0.152, r(1.685), 0.01], null, `ear-inner-${side}`))
  }
  head.add(ellipsoid(0.12, 0.022, 0.03, skin, [0, r(1.765), 0.145], null, 'brow-ridge'))
  // Nose: bridge, tip and two nostrils.
  head.add(ellipsoid(0.02, 0.055, 0.028, skin, [0, r(1.66), 0.165], [0.25, 0, 0], 'nose-bridge'))
  head.add(ellipsoid(0.03, 0.026, 0.03, skin, [0, r(1.615), 0.178], null, 'nose-tip'))
  for (const s of [-1, 1]) {
    head.add(ellipsoid(0.009, 0.006, 0.006, m.skinShade, [s * 0.016, r(1.608), 0.19], null, `nostril-${s < 0 ? 'l' : 'r'}`))
  }
  // Eyes: a white eyeball, an iris and pupil, and a relaxed upper lid that hides the top quarter.
  for (const s of [-1, 1]) {
    const side = s < 0 ? 'l' : 'r'
    head.add(ellipsoid(0.028, 0.016, 0.013, m.sclera, [s * 0.058, r(1.725), 0.158], null, `eye-${side}`))
    head.add(ellipsoid(0.0105, 0.0105, 0.008, m.iris, [s * 0.058, r(1.725), 0.169], null, `iris-${side}`))
    head.add(ellipsoid(0.005, 0.005, 0.004, m.pupil, [s * 0.058, r(1.725), 0.176], null, `pupil-${side}`))
    head.add(ellipsoid(0.031, 0.011, 0.017, skin, [s * 0.058, r(1.752), 0.158], null, `lid-${side}`))
    const socket = ellipsoid(0.034, 0.02, 0.018, m.skinShade, [s * 0.058, r(1.7), 0.14], null, `socket-${side}`)
    socket.visible = cues.includes('sunkenEyes')
    head.add(socket)
    head.add(ellipsoid(0.048, 0.01, 0.014, m.hair, [s * 0.06, r(1.772), 0.155], [0, 0, -s * 0.12], `brow-${side}`))
    const blush = ellipsoid(0.03, 0.012, 0.008, m.blush, [s * 0.085, r(1.6), 0.15], null, `blush-${side}`)
    blush.visible = cues.includes('flush')
    head.add(blush)
  }
  // Mouth: upper and lower lip with a dark line between them.
  head.add(ellipsoid(0.038, 0.009, 0.012, m.lip, [0, r(1.508), 0.158], null, 'lip-upper'))
  head.add(ellipsoid(0.04, 0.011, 0.014, m.lip, [0, r(1.49), 0.152], null, 'lip-lower'))
  head.add(ellipsoid(0.034, 0.002, 0.008, m.lipLine, [0, r(1.499), 0.165], null, 'mouth-line'))
  // Hair: a close cap that ends above the brows. Female hair adds a mass behind the head and two
  // side locks that fall toward the shoulders.
  const cap = new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.3)
  const hair = mesh(cap, m.hair, 'hair-cap')
  hair.scale.set(0.158, 0.21, 0.19)
  hair.position.set(0, r(1.72), -0.01)
  head.add(hair)
  if (P.female) {
    head.add(ellipsoid(0.17, 0.3, 0.12, m.hair, [0, r(1.5), -0.1], null, 'hair-back'))
    for (const s of [-1, 1]) {
      head.add(ellipsoid(0.04, 0.22, 0.06, m.hair, [s * 0.135, r(1.56), -0.03], null, `hair-lock-${s < 0 ? 'l' : 'r'}`))
    }
  }
  // Sweat beads on the forehead, temple and upper lip.
  if (cues.includes('sweat')) {
    const beadGeo = new THREE.SphereGeometry(0.011, 10, 8)
    for (const [x, y, z] of [[-0.07, 0.42, 0.152], [0.09, 0.38, 0.156], [0.0, 0.47, 0.138], [-0.03, 0.1, 0.168]]) {
      head.add(mesh(beadGeo, m.sweat, 'sweat-bead'))
      head.children[head.children.length - 1].position.set(x, y, z)
    }
  }
  return head
}

function buildArm(side, m, P) {
  const shoulder = new THREE.Group()
  shoulder.name = side < 0 ? 'arm-l' : 'arm-r'
  shoulder.position.set(side * SHOULDER_X, SHOULDER_Y, 0)
  shoulder.rotation.z = side * 0.1
  // Deltoid cap and a short gown sleeve over the top of the upper arm.
  shoulder.add(ellipsoid(0.112, 0.105, 0.11, m.gown, [0, 0.01, 0]))
  const sleeve = ringLoft([
    { y: 0.03, rx: 0.118, rz: 0.114 },
    { y: -0.14, rx: 0.114, rz: 0.11 },
    { y: -0.3, rx: 0.106, rz: 0.102 },
    { y: -0.36, rx: 0.1, rz: 0.1 },
  ])
  shoulder.add(mesh(sleeve, m.gown, 'sleeve'))
  const upper = ringLoft([
    { y: 0.0, rx: 0.09, rz: 0.092 },
    { y: -0.2, rx: 0.084, rz: 0.086 },
    { y: -0.4, rx: 0.072, rz: 0.073 },
    { y: -0.6, rx: 0.062, rz: 0.063 },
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
  // Hand: a palm, four capsule fingers and a thumb.
  const hand = new THREE.Group()
  hand.name = 'hand'
  hand.position.set(0, -0.56, 0)
  hand.add(ellipsoid(0.05, 0.07, 0.026, m.skin, [0, -0.09, 0], null, 'palm'))
  for (const x of [-0.03, -0.01, 0.011, 0.031]) {
    const finger = mesh(new THREE.CapsuleGeometry(0.0125, 0.05, 4, 8), m.skin, 'finger')
    finger.position.set(x, -0.2, 0)
    hand.add(finger)
  }
  const thumb = mesh(new THREE.CapsuleGeometry(0.014, 0.045, 4, 8), m.skin, 'thumb')
  thumb.position.set(side * 0.05, -0.1, 0.005)
  thumb.rotation.z = -side * 0.6
  hand.add(thumb)
  elbow.add(hand)
  shoulder.add(elbow)
  return shoulder
}

// Builds the full figure for a variant. Returns the root plus the parts that animate.
// extras.cues: list of visible-sign cue names (see bodyCues). extras.shadowTexture: optional.
export function buildFigure(variant = {}, extras = {}) {
  const P = figureProportions(variant)
  const cues = extras.cues || []
  const m = materials(P, cues)
  // Root sits at the world origin, so markers, floor and contact glow share one frame. The body
  // group is lifted by centerY so the figure stands centred on the origin.
  const root = new THREE.Group()
  root.name = 'figure'

  const body = new THREE.Group()
  body.scale.setScalar(P.scale)
  body.position.y = -P.centerY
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
    if (cues.includes('purpura')) {
      // Purple spots show on the ankles, where skin is visible below the trousers.
      for (const [dx, dy] of [[-0.03, -1.66], [0.02, -1.7], [-0.01, -1.74], [0.035, -1.76]]) {
        body.add(ellipsoid(0.018, 0.018, 0.006, m.purple, [side * HIP_X + dx, dy, 0.08], null, 'purpura'))
      }
    }
  }

  // Upper body: gown top, neck, head, arms. Breathing acts on the chest group.
  const upper = new THREE.Group()
  upper.name = 'upper'
  upper.position.y = PIVOT
  body.add(upper)
  const chest = new THREE.Group()
  chest.name = 'chest'
  upper.add(chest)
  const gownRings = torsoRings(P).filter(r => r.y >= 0.06).map(r => ({ y: r.y - PIVOT, rx: r.rx + 0.022, rz: r.rz + 0.02 }))
  chest.add(mesh(ringLoft(gownRings), m.gown, 'gown'))
  if (cues.includes('roseSpots')) {
    // Rose spots on the trunk, seated on the gown front.
    for (const [x, y] of [[-0.1, 0.9], [0.05, 0.84], [0.12, 0.7], [-0.07, 0.64], [0.02, 0.56], [-0.12, 0.5], [0.09, 0.45]]) {
      const z = gownFront(y, P) * 0.94 + 0.004
      chest.add(ellipsoid(0.02, 0.02, 0.005, m.rose, [x, y - PIVOT, z], null, 'rose-spot'))
    }
  }
  const neckFlare = cues.includes('bullNeck') ? 1.3 : 1
  const neck = ringLoft([
    { y: 1.14 - PIVOT, rx: 0.13 * neckFlare, rz: 0.125 * neckFlare },
    { y: 1.3 - PIVOT, rx: 0.085 * neckFlare, rz: 0.09 * neckFlare },
    { y: 1.47 - PIVOT, rx: 0.078, rz: 0.082 },
  ])
  chest.add(mesh(neck, m.skin, 'neck'))
  if (cues.includes('neckNodes')) {
    for (const s of [-1, 1]) {
      chest.add(ellipsoid(0.03, 0.03, 0.03, m.skin, [s * 0.1, 1.3 - PIVOT, 0.06], null, `neck-node-${s < 0 ? 'l' : 'r'}`))
    }
  }
  const head = buildHead(m, P, cues)
  head.position.y -= PIVOT
  upper.add(head)
  const armL = buildArm(-1, m, P)
  const armR = buildArm(1, m, P)
  armL.position.y -= PIVOT
  armR.position.y -= PIVOT
  chest.add(armL, armR)

  // Contact glow under the feet (painted by the caller's texture when given), and a soft
  // shadow from the key light on the floor plane.
  if (extras.shadowTexture) {
    const glow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.35 * P.scale, 0.56 * P.scale),
      new THREE.MeshBasicMaterial({ map: extras.shadowTexture, transparent: true, depthWrite: false, opacity: 0.85 }),
    )
    glow.rotation.x = -Math.PI / 2
    glow.position.set(0, P.feetY - 0.01, 0)
    glow.name = 'contact-shadow'
    root.add(glow)
  }
  const floor = mesh(new THREE.PlaneGeometry(6, 6), m.shadow, 'floor-shadow')
  floor.rotation.x = -Math.PI / 2
  floor.position.set(0, P.feetY - 0.005, 0)
  floor.receiveShadow = true
  root.add(floor)

  root.traverse(o => {
    if (o.isMesh && o.name !== 'floor-shadow' && o.name !== 'contact-shadow') {
      o.castShadow = true
      o.receiveShadow = true
    }
  })

  const allMaterials = Object.values(m)
  return { root, body, upper, chest, head, armL, armR, figure: P, materials: allMaterials, cues }
}

// Free every geometry and material the figure created (called when the view unmounts).
export function disposeFigure(built) {
  if (!built || !built.root) return
  built.root.traverse(o => {
    if (o.geometry) o.geometry.dispose()
  })
  for (const mat of built.materials || []) mat.dispose()
}
