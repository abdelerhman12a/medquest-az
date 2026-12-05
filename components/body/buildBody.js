// Procedural body for the causal player, built in code only. Every shape is one of: a ring loft
// (a smooth tube with elliptical rings, for torso, neck, limbs, gown and trousers), a scaled
// sphere (head, face features, hands, feet, decals) or a capsule (fingers, hair strands). The skin
// texture is painted on a canvas at run time (pores, fine noise, faint veins, redness). No model
// file, image, texture file or loader is used. Coordinates are adult body units (about 1 unit =
// 0.47 m, feet near y = -1.9, crown near y = 1.92). Child and female variants come from
// figureProportions(). Visible signs add small visual cues (pale, flushed, sweaty, bluish, yellow,
// spots, sunken eyes, neck nodes, bull neck) through the `cues` option; see bodyCues() in
// src/engine/body.js. swapCharacter() lets a character loaded by the caller replace the body.
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { figureProportions, ADULT_BODY, proceduralSeatDrop, SEAT_TOP_Y } from '../../src/engine/body.js'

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
const BLINK_PERIOD = 4.6 // seconds between blinks (idle motion)
const BLINK_TIME = 0.16 // seconds a blink takes

// Smooth tube made from elliptical rings, ordered top to bottom. Rings are joined with two
// triangles per segment and closed with flat caps (separate vertices, so the rim stays crisp).
// opts.fold = { amp, count } adds soft vertical folds (radius varies around the ring) for cloth.
export function ringLoft(rings, segments = 28, opts = {}) {
  const sorted = [...rings].sort((a, b) => b.y - a.y)
  const n = sorted.length
  const positions = []
  const uvs = []
  const indices = []
  const fold = opts.fold || null
  const ringPoint = (r, i) => {
    const a = (i / segments) * Math.PI * 2
    const k = fold ? 1 + fold.amp * Math.sin(a * fold.count) : 1
    return [(r.cx || 0) + Math.cos(a) * r.rx * k, r.y, (r.cz || 0) + Math.sin(a) * r.rz * k]
  }
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < segments; i++) {
      positions.push(...ringPoint(sorted[j], i))
      uvs.push(i / segments, j / Math.max(1, n - 1))
    }
  }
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
    const v = top ? 0 : 1
    positions.push(r.cx || 0, r.y, r.cz || 0)
    uvs.push(0.5, 0.5)
    for (let i = 0; i < segments; i++) {
      positions.push(...ringPoint(r, i))
      uvs.push(i / segments, v)
    }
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
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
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

// Skin texture painted on a small canvas: fine grain, pores, a few faint veins and soft redness.
// Used both as colour (near white, so the skin colour still shows) and as a bump map. Returns null
// outside the browser, where the plain material is used.
export function makeSkinTexture() {
  if (typeof document === 'undefined') return null
  const S = 256
  const c = document.createElement('canvas')
  c.width = S
  c.height = S
  const ctx = c.getContext('2d')
  if (!ctx) return null
  const img = ctx.createImageData(S, S)
  let seed = 7
  const rnd = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const v = Math.round(236 + rnd() * 19)
      const o = (y * S + x) * 4
      img.data[o] = v
      img.data[o + 1] = v
      img.data[o + 2] = v
      img.data[o + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
  // Soft redness blotches
  for (let i = 0; i < 14; i++) {
    const x = rnd() * S
    const y = rnd() * S
    const g = ctx.createRadialGradient(x, y, 1, x, y, 20 + rnd() * 26)
    g.addColorStop(0, 'rgba(210,90,80,0.10)')
    g.addColorStop(1, 'rgba(210,90,80,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, S, S)
  }
  // Pores: tiny dark dots
  ctx.fillStyle = 'rgba(110,80,62,0.32)'
  for (let i = 0; i < 1100; i++) {
    ctx.beginPath()
    ctx.arc(rnd() * S, rnd() * S, 0.45 + rnd() * 0.7, 0, Math.PI * 2)
    ctx.fill()
  }
  // Faint veins: a few wandering curves
  ctx.lineWidth = 1
  for (let i = 0; i < 6; i++) {
    ctx.strokeStyle = 'rgba(120,70,100,0.16)'
    ctx.beginPath()
    let x = rnd() * S
    let y = rnd() * S
    ctx.moveTo(x, y)
    for (let k = 0; k < 6; k++) {
      x += (rnd() - 0.5) * 60
      y += 14 + rnd() * 10
      ctx.lineTo(x, y)
    }
    ctx.stroke()
  }
  const tex = new THREE.CanvasTexture(c)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function materials(P, cues, skinTex) {
  const std = (color, roughness, extra) => new THREE.MeshStandardMaterial({ color, roughness, metalness: 0, ...extra })
  const skinColor = skinColorFor(cues)
  // Skin: a soft sheen and a faint warm glow give a light, subsurface-like edge, plus the painted
  // texture for pores and fine detail.
  const skin = new THREE.MeshPhysicalMaterial({
    color: skinColor,
    map: skinTex || null,
    bumpMap: skinTex || null,
    bumpScale: 0.6,
    roughness: 0.5,
    metalness: 0,
    sheen: 0.35,
    sheenRoughness: 0.45,
    sheenColor: new THREE.Color('#ffc9ae'),
    clearcoat: 0.12,
    clearcoatRoughness: 0.5,
    emissive: new THREE.Color('#2a1008'),
    emissiveIntensity: 0.12,
  })
  const shade = skinColor.clone().lerp(new THREE.Color('#000000'), 0.35)
  // Sweat beads are matte, like the rest of the skin: no clear coat and no shine.
  const sweat = new THREE.MeshStandardMaterial({
    color: PALETTE.sweat,
    roughness: 0.85,
    metalness: 0,
    transparent: true,
    opacity: 0.9,
  })
  // Eyes are wet: a clear coat on the white and the iris gives a moving specular highlight.
  const eyeSclera = new THREE.MeshPhysicalMaterial({
    color: cues.includes('jaundice') ? PALETTE.scleraJaundice : PALETTE.sclera,
    roughness: 0.2,
    clearcoat: 0.7,
    clearcoatRoughness: 0.1,
  })
  const iris = new THREE.MeshPhysicalMaterial({ color: PALETTE.iris, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.08 })
  return {
    skin,
    skinShade: new THREE.MeshStandardMaterial({ color: shade, roughness: 0.6, metalness: 0 }),
    hair: std(P.female ? PALETTE.hairFemale : PALETTE.hairMale, 0.7),
    gown: std(PALETTE.gown, 0.85),
    trousers: std(PALETTE.trousers, 0.85),
    shoe: std(PALETTE.shoe, 0.45),
    couch: std('#8d98a4', 0.32, { metalness: 0.65 }),
    vinyl: std('#3576ad', 0.38, { metalness: 0.02 }),
    paper: std('#f4f7fa', 0.85),
    sclera: eyeSclera,
    iris,
    pupil: std(PALETTE.pupil, 0.2),
    lip: std(cues.includes('cyanosis') ? PALETTE.lipCyanosis : PALETTE.lip, 0.4),
    lipLine: std(PALETTE.lipLine, 0.5),
    sweat,
    blush: new THREE.MeshBasicMaterial({ color: PALETTE.blush, transparent: true, opacity: 0.32, depthWrite: false }),
    rose: std(PALETTE.rose, 0.6),
    purple: std(PALETTE.purple, 0.6),
    // A larger bruise (ecchymosis) with the pinpoint purple spots around it.
    bruise: std('#5e2c7a', 0.9),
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

// Seated legs, in the body's frame before the drop: the hip joint, the thigh length and where the knee sits.
const PROC_HIP_JOINT = 0.03
const SEATED_THIGH = 0.86
const SEATED_KNEE_Z = SEATED_THIGH

function seatedShinRings(side) {
  const cx = side * HIP_X
  const cz = SEATED_KNEE_Z
  return [
    { y: PROC_HIP_JOINT, rx: 0.13, rz: 0.13, cx, cz },
    { y: -0.2, rx: 0.125, rz: 0.125, cx, cz },
    { y: -0.45, rx: 0.105, rz: 0.105, cx, cz },
    { y: -0.62, rx: 0.1, rz: 0.1, cx, cz },
    { y: -0.74, rx: 0.08, rz: 0.08, cx, cz },
  ]
}

// The exam couch the seated figure sits on: a padded blue vinyl mattress with a white paper sheet and a
// pillow at the head end, on a grey steel base with a steel rail along each side and four legs with feet.
// Rounded boxes and cylinders only, so it stays cheap to draw. The mattress top is SEAT_TOP_Y, where the
// hips rest. With a shadow texture, a soft contact shadow sits on the floor under the couch.
function couch(m, P, shadowTexture) {
  const top = SEAT_TOP_Y
  const floor = ADULT_BODY.feetY
  const frontZ = 0.72
  const backZ = -0.48
  const len = frontZ - backZ
  const cz = (frontZ + backZ) / 2
  const mattressH = 0.2
  const baseH = 0.1
  const legTop = top - mattressH - baseH
  const at = (obj, x, y, z) => { obj.position.set(x, y, z); return obj }
  const group = new THREE.Group()
  group.name = 'couch'
  const baseY = legTop + baseH / 2
  // steel base and the rails that frame it
  group.add(at(mesh(new THREE.BoxGeometry(1.42, baseH, len - 0.12), m.couch, 'couch-base'), 0, baseY, cz))
  for (const x of [-0.73, 0.73]) {
    group.add(at(mesh(new THREE.BoxGeometry(0.05, baseH + 0.04, len), m.couch, 'couch-rail'), x, baseY + 0.02, cz))
  }
  const legH = legTop - floor
  for (const x of [-0.62, 0.62]) {
    for (const z of [frontZ - 0.14, backZ + 0.14]) {
      group.add(at(mesh(new THREE.CylinderGeometry(0.03, 0.03, legH, 8), m.couch, 'couch-leg'), x, floor + legH / 2, z))
      group.add(at(mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.02, 10), m.couch, 'couch-foot'), x, floor + 0.01, z))
    }
  }
  // padded mattress: rounded vinyl, then a paper sheet laid over the top and a pillow at the head end
  group.add(at(mesh(new RoundedBoxGeometry(1.5, mattressH, len - 0.06, 1, 0.07), m.vinyl, 'couch-mattress'), 0, top - mattressH / 2, cz))
  group.add(at(mesh(new THREE.BoxGeometry(1.44, 0.014, len - 0.26), m.paper, 'couch-sheet'), 0, top + 0.008, cz + 0.02))
  group.add(at(mesh(new RoundedBoxGeometry(0.56, 0.12, 0.3, 1, 0.05), m.paper, 'couch-pillow'), 0, top + 0.09, backZ + 0.24))
  if (shadowTexture) {
    const shade = new THREE.Mesh(
      new THREE.PlaneGeometry(2.1, 1.35),
      new THREE.MeshBasicMaterial({ map: shadowTexture, transparent: true, depthWrite: false, opacity: 0.6 }),
    )
    shade.rotation.x = -Math.PI / 2
    shade.position.set(0, floor + 0.006, cz)
    shade.name = 'contact-shadow'
    group.add(shade)
  }
  group.traverse(o => { if (o.isMesh && o.name !== 'contact-shadow') o.receiveShadow = true })
  return group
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

// Hair strands: thin capsules laid on the surface of the hair cap, running from crown to brow.
function hairStrands(m, r) {
  const group = new THREE.Group()
  group.name = 'hair-strands'
  const center = [0, r(1.72), -0.01]
  const radii = [0.158, 0.21, 0.19]
  const up = new THREE.Vector3(0, 1, 0)
  const geo = new THREE.CapsuleGeometry(0.0055, 0.13, 3, 6)
  for (const phi of [0.42, 0.62]) {
    for (let k = 0; k < 9; k++) {
      const th = (k / 9) * Math.PI * 2 + phi
      const sp = Math.sin(phi)
      const cp = Math.cos(phi)
      const p = new THREE.Vector3(
        center[0] + radii[0] * 1.012 * sp * Math.cos(th),
        center[1] + radii[1] * 1.012 * cp,
        center[2] + radii[2] * 1.012 * sp * Math.sin(th),
      )
      const tangent = new THREE.Vector3(radii[0] * cp * Math.cos(th), -radii[1] * sp, radii[2] * cp * Math.sin(th)).normalize()
      const s = mesh(geo, m.hair, 'hair-strand')
      s.position.copy(p)
      s.quaternion.setFromUnitVectors(up, tangent)
      group.add(s)
    }
  }
  return group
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
  // Brow ridge: a firmer bar over the eye sockets, with a soft hollow at the bridge.
  head.add(ellipsoid(0.12, 0.024, 0.032, skin, [0, r(1.765), 0.145], null, 'brow-ridge'))
  head.add(ellipsoid(0.05, 0.02, 0.02, skin, [0, r(1.73), 0.152], null, 'brow-bridge'))
  // Nose: bridge, tip and two nostrils.
  head.add(ellipsoid(0.02, 0.055, 0.028, skin, [0, r(1.66), 0.165], [0.25, 0, 0], 'nose-bridge'))
  head.add(ellipsoid(0.03, 0.026, 0.03, skin, [0, r(1.615), 0.178], null, 'nose-tip'))
  for (const s of [-1, 1]) {
    head.add(ellipsoid(0.009, 0.006, 0.006, m.skinShade, [s * 0.016, r(1.608), 0.19], null, `nostril-${s < 0 ? 'l' : 'r'}`))
  }
  // Eyes: a white eyeball, an iris with a clear coat (for the highlight), a pupil, a relaxed upper
  // lid that hides the top quarter, and a row of lashes on the lid edge. The lids blink in useFrame.
  head.userData.lids = []
  for (const s of [-1, 1]) {
    const side = s < 0 ? 'l' : 'r'
    head.add(ellipsoid(0.028, 0.017, 0.013, m.sclera, [s * 0.058, r(1.725), 0.158], null, `eye-${side}`))
    head.add(ellipsoid(0.0105, 0.0105, 0.008, m.iris, [s * 0.058, r(1.725), 0.169], null, `iris-${side}`))
    head.add(ellipsoid(0.005, 0.005, 0.004, m.pupil, [s * 0.058, r(1.725), 0.176], null, `pupil-${side}`))
    const lidY = r(1.752)
    const lid = ellipsoid(0.031, 0.011, 0.017, skin, [s * 0.058, lidY, 0.158], null, `lid-${side}`)
    head.add(lid)
    head.userData.lids.push({ mesh: lid, base: lidY })
    head.add(ellipsoid(0.03, 0.0045, 0.007, m.hair, [s * 0.058, lidY + 0.0095, 0.166], [0, 0, s * 0.05], `lashes-${side}`))
    const socket = ellipsoid(0.034, 0.02, 0.018, m.skinShade, [s * 0.058, r(1.7), 0.14], null, `socket-${side}`)
    socket.visible = cues.includes('sunkenEyes')
    head.add(socket)
    head.add(ellipsoid(0.048, 0.01, 0.014, m.hair, [s * 0.06, r(1.772), 0.155], [0, 0, -s * 0.12], `brow-${side}`))
    const blush = ellipsoid(0.045, 0.026, 0.01, m.blush, [s * 0.085, r(1.6), 0.15], null, `blush-${side}`)
    blush.visible = cues.includes('flush')
    head.add(blush)
  }
  // Mouth: upper and lower lip with a dark line between them, and a soft chin crease.
  head.add(ellipsoid(0.038, 0.009, 0.012, m.lip, [0, r(1.508), 0.158], null, 'lip-upper'))
  head.add(ellipsoid(0.04, 0.011, 0.014, m.lip, [0, r(1.49), 0.152], null, 'lip-lower'))
  head.add(ellipsoid(0.034, 0.002, 0.008, m.lipLine, [0, r(1.499), 0.165], null, 'mouth-line'))
  // Hair: a close cap that ends above the brows, with strands laid over it. Female hair adds a mass
  // behind the head and two side locks that fall toward the shoulders.
  const cap = new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.3)
  const hair = mesh(cap, m.hair, 'hair-cap')
  hair.scale.set(0.158, 0.21, 0.19)
  hair.position.set(0, r(1.72), -0.01)
  head.add(hair)
  head.add(hairStrands(m, r))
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
      const bead = mesh(beadGeo, m.sweat, 'sweat-bead')
      bead.position.set(x, y, z)
      head.add(bead)
    }
  }
  return head
}

function buildArm(side, m, P) {
  const shoulder = new THREE.Group()
  shoulder.name = side < 0 ? 'arm-l' : 'arm-r'
  shoulder.position.set(side * SHOULDER_X, SHOULDER_Y, 0)
  shoulder.rotation.z = side * 0.1
  // Deltoid cap and a gown sleeve that tapers from the shoulder to the elbow, with soft folds.
  shoulder.add(ellipsoid(0.112, 0.105, 0.11, m.gown, [0, 0.01, 0]))
  const sleeve = ringLoft([
    { y: 0.03, rx: 0.12, rz: 0.116 },
    { y: -0.14, rx: 0.116, rz: 0.112 },
    { y: -0.3, rx: 0.108, rz: 0.104 },
    { y: -0.36, rx: 0.104, rz: 0.102 },
  ], 28, { fold: { amp: 0.03, count: 4 } })
  shoulder.add(mesh(sleeve, m.gown, 'sleeve'))
  const upper = ringLoft([
    { y: 0.0, rx: 0.09, rz: 0.092 },
    { y: -0.2, rx: 0.084, rz: 0.086 },
    { y: -0.4, rx: 0.072, rz: 0.073 },
    { y: -0.6, rx: 0.062, rz: 0.063 },
  ])
  shoulder.add(mesh(upper, m.skin, 'upper-arm'))
  const elbow = new THREE.Group()
  elbow.name = 'elbow'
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
  // Hand: a palm with knuckles, four fingers of two jointed segments each, and a thumb.
  const hand = new THREE.Group()
  hand.name = 'hand'
  hand.position.set(0, -0.56, 0)
  hand.add(ellipsoid(0.052, 0.068, 0.027, m.skin, [0, -0.09, 0], null, 'palm'))
  for (const x of [-0.03, -0.01, 0.011, 0.031]) {
    const knuckle = mesh(new THREE.SphereGeometry(0.0125, 8, 6), m.skin, 'knuckle')
    knuckle.position.set(x, -0.158, 0)
    hand.add(knuckle)
    const proximal = mesh(new THREE.CapsuleGeometry(0.0118, 0.032, 3, 6), m.skin, 'finger')
    proximal.position.set(x, -0.188, -0.002)
    hand.add(proximal)
    const distal = mesh(new THREE.CapsuleGeometry(0.0108, 0.028, 3, 6), m.skin, 'finger')
    distal.position.set(x, -0.226, -0.008)
    distal.rotation.x = 0.25
    hand.add(distal)
  }
  const thumb = mesh(new THREE.CapsuleGeometry(0.0135, 0.04, 3, 6), m.skin, 'thumb')
  thumb.position.set(side * 0.05, -0.1, 0.006)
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
  const skinTex = makeSkinTexture()
  const m = materials(P, cues, skinTex)
  // Root sits at the world origin, so markers, floor and contact glow share one frame. The body
  // group is lifted by centerY so the figure stands centred on the origin.
  const root = new THREE.Group()
  root.name = 'figure'

  // Seated: the body is lowered so the hip joint sits on the couch (see proceduralSeatDrop).
  const seated = Boolean(extras.seated)
  const body = new THREE.Group()
  body.name = 'procedural-body'
  body.scale.setScalar(P.scale)
  body.position.y = -P.centerY + (seated ? proceduralSeatDrop(variant) : 0)
  root.add(body)
  if (seated) root.add(couch(m, P, extras.shadowTexture))

  // Lower body: trousers from the hips down, shoes and ankles. Stays still.
  const pelvis = torsoRings(P).filter(r => r.y <= 0.06)
  body.add(mesh(ringLoft(pelvis), m.trousers, 'pelvis'))
  for (const side of [-1, 1]) {
    const name = side < 0 ? 'leg-l' : 'leg-r'
    const tag = side < 0 ? 'l' : 'r'
    if (seated) {
      // Thigh forward along the couch, shin down over its front edge, shoe pointing forward.
      const thighGeo = new THREE.CylinderGeometry(0.16, 0.165, SEATED_THIGH, 24)
      thighGeo.rotateX(Math.PI / 2)
      const thigh = mesh(thighGeo, m.trousers, `${name}-thigh`)
      thigh.position.set(side * HIP_X, PROC_HIP_JOINT, SEATED_THIGH / 2)
      body.add(thigh)
      body.add(mesh(ringLoft(seatedShinRings(side)), m.trousers, name))
      body.add(mesh(ringLoft([
        { y: -0.74, rx: 0.075, rz: 0.078, cx: side * HIP_X, cz: SEATED_KNEE_Z },
        { y: -0.84, rx: 0.066, rz: 0.07, cx: side * HIP_X, cz: SEATED_KNEE_Z },
      ]), m.skin, `ankle-${tag}`))
      body.add(ellipsoid(0.085, 0.065, 0.17, m.shoe, [side * HIP_X, -0.88, SEATED_KNEE_Z + 0.07], null, `shoe-${tag}`))
      if (cues.includes('purpura')) {
        body.add(ellipsoid(0.04, 0.03, 0.006, m.bruise, [side * HIP_X - 0.006, -0.76, SEATED_KNEE_Z], null, 'purpura'))
        for (const [dx, dy] of [[-0.03, -0.7], [0.02, -0.74], [-0.01, -0.78], [0.035, -0.8], [-0.045, -0.76], [0.05, -0.7]]) {
          body.add(ellipsoid(0.014, 0.014, 0.006, m.purple, [side * HIP_X + dx, dy, SEATED_KNEE_Z], null, 'purpura'))
        }
      }
      continue
    }
    body.add(mesh(ringLoft(legRings(side, P)), m.trousers, name))
    body.add(mesh(ringLoft([
      { y: -1.58, rx: 0.075, rz: 0.078, cx: side * HIP_X },
      { y: -1.8, rx: 0.066, rz: 0.07, cx: side * HIP_X },
    ]), m.skin, `ankle-${tag}`))
    body.add(ellipsoid(0.085, 0.065, 0.17, m.shoe, [side * HIP_X, -1.84, 0.06], null, `shoe-${tag}`))
    if (cues.includes('purpura')) {
      // Purple spots show on the ankles, where skin is visible below the trousers.
      body.add(ellipsoid(0.04, 0.03, 0.006, m.bruise, [side * HIP_X - 0.006, -1.68, 0.08], null, 'purpura'))
      for (const [dx, dy] of [[-0.03, -1.66], [0.02, -1.7], [-0.01, -1.74], [0.035, -1.76], [-0.045, -1.68], [0.05, -1.62]]) {
        body.add(ellipsoid(0.014, 0.014, 0.006, m.purple, [side * HIP_X + dx, dy, 0.08], null, 'purpura'))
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
  // The gown has soft vertical folds on the bodice, which read as cloth rather than a tube.
  chest.add(mesh(ringLoft(gownRings, 28, { fold: { amp: 0.018, count: 7 } }), m.gown, 'gown'))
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
      chest.add(ellipsoid(0.055, 0.055, 0.055, m.skin, [s * 0.11, 1.3 - PIVOT, 0.09], null, `neck-node-${s < 0 ? 'l' : 'r'}`))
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
  // Shoulder slope: a soft gown bridge that joins each arm to the top of the torso.
  for (const s of [-1, 1]) {
    chest.add(ellipsoid(0.1, 0.06, 0.12, m.gown, [s * 0.3, SHOULDER_Y - 0.05 - PIVOT, 0], [0, 0, -s * 0.18], `shoulder-${s < 0 ? 'l' : 'r'}`))
  }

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
  const textures = skinTex ? [skinTex] : []
  return { root, body, upper, chest, head, armL, armR, figure: P, materials: allMaterials, textures, cues, lids: head.userData.lids }
}

// Hands the body over to a character the caller has already loaded (an Object3D, for example a
// scene from a 3D character file, normalised to the same frame: feet near y = -1.9, centred on
// the origin). This file itself never loads anything.
// The procedural body is hidden, not deleted, so restoring it is one call. Sign markers and the
// floor stay in place. Returns a function that puts the procedural body back.
export function swapCharacter(built, object3d) {
  if (!built || !built.root || !object3d) return () => {}
  built.body.visible = false
  built.root.add(object3d)
  built.character = object3d
  return () => {
    built.root.remove(object3d)
    built.body.visible = true
    built.character = null
  }
}

// Idle blink: the upper lids drop for a short moment every few seconds. Returns nothing; call it
// each frame with the elapsed time in seconds.
export function applyBlink(built, t) {
  if (!built || !built.lids) return
  const phase = t % BLINK_PERIOD
  const k = phase < BLINK_TIME ? Math.sin((phase / BLINK_TIME) * Math.PI) : 0
  for (const lid of built.lids) lid.mesh.position.y = lid.base - 0.012 * k
}

// Free every geometry, material and texture the figure created (called when the view unmounts).
export function disposeFigure(built) {
  if (!built || !built.root) return
  built.root.traverse(o => {
    if (o.geometry) o.geometry.dispose()
  })
  for (const mat of built.materials || []) mat.dispose()
  for (const tex of built.textures || []) tex.dispose()
}
