'use client'
// Procedural body for the causal player. Built in code only (see ./body/buildBody.js): no model
// files, no textures from disk, nothing from /public. When the caller passes a loaded character
// (Remy or Shannon), it replaces the procedural body, scaled by age about its feet, and the camera
// frames the face and upper body. Markers come from figureMarkerPosition() for the procedural body
// and characterMarkerPosition() for a character; both follow the same flat-figure points. Breathing speed comes from the case
// respiratory rate, and a gentle idle sway runs unless the member asked for reduced motion.
// Sign cues (pale, flushed, sweaty, bluish, spots and so on) change the body; see bodyCues().
// If WebGL fails, the error boundary shows the flat figure instead.
import { Component, useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import {
  figureMarkerPosition, characterMarkerPosition, characterHeightScale, decalPlan, posturePlan, PROCEDURAL_BUILT_IN,
} from '../src/engine/body.js'
import { buildFigure, disposeFigure, swapCharacter, applyBlink } from './body/buildBody.js'
import { breatheCharacter, CHARACTER_HEIGHT, CHARACTER_FEET_Y, poseCharacterLegs, seatedHolderY, seatedHolderZ } from './body/characterPose.js'
import { buildDecals, applyCharacterPosture, shiverOffset, trunkAngle, poseArms, poseCharacterArms } from './body/visualEffects.js'

const MARK = '#ffc24b'

// Soft radial shadow painted on a small canvas. Created only in the browser.
function makeShadowTexture() {
  if (typeof document === 'undefined') return null
  const c = document.createElement('canvas')
  c.width = 256
  c.height = 128
  const ctx = c.getContext('2d')
  if (!ctx) return null
  const g = ctx.createRadialGradient(128, 64, 4, 128, 64, 124)
  g.addColorStop(0, 'rgba(0,0,0,0.75)')
  g.addColorStop(0.5, 'rgba(0,0,0,0.35)')
  g.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 256, 128)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

// Camera for the character: the face and upper body (waist up) fill the frame. The aim point sits
// near the top of the (scaled) body. The distance is the adult distance for every character, so a
// child (scaled down by age) looks smaller in the frame, as a child does next to an adult.
function upperFrame(heightScale) {
  const H = CHARACTER_HEIGHT * heightScale
  return { targetY: CHARACTER_FEET_Y + 0.78 * H, distance: 1.0 * CHARACTER_HEIGHT }
}

// Camera for the procedural body: the whole figure in view, as before.
function fullFrame(child) {
  return { targetY: 0, distance: child ? 5.3 : 8.2 }
}

// Lowest flat-figure y (200 x 420 space) that the upper frame still shows; markers below it need the whole body.
const UPPER_FRAME_MAX_FLAT_Y = 195

// Camera for a character when a leg sign is showing: the whole figure, feet to crown.
function fullCharacterFrame() {
  return { targetY: 0, distance: 2.2 * CHARACTER_HEIGHT }
}

// Camera for a seated figure (procedural or character): the whole seated figure and the couch under it.
// Turned about 35 degrees and raised a little, so the thighs run across the frame instead of straight at the
// lens. Seen from the front, the seated legs foreshorten into the body and the figure reads as standing.
function seatedFrame() {
  return { targetY: -0.2, distance: 5.7, azimuth: 0.6, lift: 1.2 }
}

// Camera position for a frame: on a circle about the aim point, at the frame's azimuth and lift.
function cameraPosition(frame) {
  const az = frame.azimuth || 0
  return [frame.distance * Math.sin(az), frame.targetY + 0.05 + (frame.lift || 0), frame.distance * Math.cos(az)]
}

// Sets the camera aim and distance. Runs when the framing changes (the character arrives).
function CameraFrame({ targetY, distance, azimuth = 0, lift = 0 }) {
  const { camera } = useThree()
  const x = distance * Math.sin(azimuth)
  const y = targetY + 0.05 + lift
  const z = distance * Math.cos(azimuth)
  useEffect(() => {
    camera.position.set(x, y, z)
    camera.lookAt(0, targetY, 0)
  }, [camera, x, y, z, targetY])
  return null
}

// Test hook, only with ?audit=1 in the URL: where each marker lands on the canvas, whether the body hides
// it, how much of the frame the figure fills, and the posture in use. The presentation auditor reads it.
function auditRequested() {
  return typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('audit')
}

function publishAudit(state, built, character, placed, pose, cues, seq) {
  seq.n += 1
  if (seq.n % 10 !== 1) return
  const { camera, size, raycaster } = state
  const w = size.width
  const h = size.height
  const target = character || built.body
  target.updateMatrixWorld(true)
  const toScreen = (x, y, z) => {
    const v = new THREE.Vector3(x, y, z).project(camera)
    return { x: Math.round(((v.x + 1) * w) / 2), y: Math.round(((1 - v.y) * h) / 2) }
  }
  const markers = placed.map(({ id, number, label, text, p }) => {
    const at = new THREE.Vector3(p.x, p.y, p.z)
    const dist = camera.position.distanceTo(at)
    raycaster.set(camera.position, at.clone().sub(camera.position).normalize())
    const hit = raycaster.intersectObject(target, true)[0]
    const s = toScreen(p.x, p.y, p.z)
    return {
      id, number, label, text, x: s.x, y: s.y,
      inView: s.x >= 0 && s.x <= w && s.y >= 0 && s.y <= h,
      occluded: Boolean(hit && hit.distance < dist - 0.03),
    }
  })
  // The figure's extent on screen. A character is measured from its skeleton joints, padded by a
  // head-top and sole allowance (the joints sit inside the outline); the procedural body by its box.
  const xs = []
  const ys = []
  const bones = []
  target.traverse(o => { if (o.isSkinnedMesh && o.skeleton) bones.push(...o.skeleton.bones) })
  if (bones.length) {
    for (const b of bones) {
      const v = new THREE.Vector3().setFromMatrixPosition(b.matrixWorld)
      for (const dy of [-0.12, 0.12]) {
        const s = toScreen(v.x, v.y + dy, v.z)
        xs.push(s.x)
        ys.push(s.y)
      }
    }
  } else {
    const box = new THREE.Box3().setFromObject(target)
    for (const x of [box.min.x, box.max.x]) {
      for (const y of [box.min.y, box.max.y]) {
        for (const z of [box.min.z, box.max.z]) {
          const s = toScreen(x, y, z)
          xs.push(s.x)
          ys.push(s.y)
        }
      }
    }
  }
  window.__causalAudit = {
    width: w,
    height: h,
    character: Boolean(character),
    cues: [...cues],
    pose: { ...pose },
    markers,
    coverage: { height: (Math.max(...ys) - Math.min(...ys)) / h, width: (Math.max(...xs) - Math.min(...xs)) / w, source: bones.length ? 'skeleton' : 'box' },
    frames: seq.n,
  }
}

// Numbered badges are plain DOM chips placed each frame at the projected position of their marker's
// badge point. One host element and one chip per sign; chips for signs no longer shown are removed.
function placeBadges(state, placed, chips) {
  const host = state.gl.domElement.parentNode
  if (!host) return
  const { width, height } = state.size
  const live = new Set()
  for (const { id, number, badge } of placed) {
    live.add(id)
    let el = chips.get(id)
    if (!el) {
      el = document.createElement('span')
      el.className = 'causal-badge'
      el.setAttribute('aria-hidden', 'true')
      el.style.position = 'absolute'
      el.style.left = '0px'
      el.style.top = '0px'
      el.style.pointerEvents = 'none'
      el.style.zIndex = '20'
      host.appendChild(el)
      chips.set(id, el)
    }
    if (el.textContent !== String(number)) el.textContent = String(number)
    const v = new THREE.Vector3(badge[0], badge[1], badge[2]).project(state.camera)
    const x = (v.x + 1) / 2 * width
    const y = (1 - v.y) / 2 * height
    el.style.display = v.z > 1 ? 'none' : ''
    el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`
  }
  for (const [id, el] of chips) {
    if (!live.has(id)) {
      el.remove()
      chips.delete(id)
    }
  }
}

function Figure({ markers, breathingPeriod, sex, child, cues, reduceMotion, character, heightScale, severity, seated = false }) {
  const cueKey = cues.join(',')
  const built = useMemo(() => {
    const shadowTexture = makeShadowTexture()
    const list = cueKey ? cueKey.split(',') : []
    return { ...buildFigure({ sex, child }, { shadowTexture, cues: list, seated }), shadowTexture }
    // cueKey stands for cues: the figure is rebuilt only when the visible cues change.
  }, [sex, child, cueKey, seated]) // eslint-disable-line react-hooks/exhaustive-deps

  // Decals for the visible signs. The procedural body already draws some of them with its own
  // shapes, so those are skipped there; a character has none of those shapes and gets every decal.
  const decalKey = JSON.stringify(decalPlan(cues.filter(c => character || !PROCEDURAL_BUILT_IN.includes(c)), severity))
  const pose = useMemo(() => posturePlan(cues, severity), [cueKey, severity]) // eslint-disable-line react-hooks/exhaustive-deps
  const audit = useMemo(() => auditRequested(), [])
  const seq = useMemo(() => ({ n: 0 }), [])
  const chips = useMemo(() => new Map(), [])
  useEffect(() => () => { for (const el of chips.values()) el.remove(); chips.clear() }, [chips])

  useEffect(() => () => {
    disposeFigure(built)
    if (built.shadowTexture) built.shadowTexture.dispose()
  }, [built])

  // A character supplied by the caller replaces the procedural body; markers stay. It is put in a
  // holder scaled about the feet, so a child or teen keeps the feet on the floor.
  useEffect(() => {
    if (!character) return undefined
    const holder = new THREE.Group()
    holder.name = 'character-holder'
    holder.scale.setScalar(heightScale)
    // Standing: the feet stay on the floor. Seated: the hip joint sits on the couch.
    holder.position.y = seated ? seatedHolderY(character, heightScale) : CHARACTER_FEET_Y * (1 - heightScale)
    holder.position.z = seated ? seatedHolderZ(heightScale, character.userData.kneeZ) : 0
    holder.add(character)
    const restore = swapCharacter(built, holder)
    return () => { restore(); holder.remove(character) }
  }, [built, character, heightScale, seated])

  // Hands on the belly, or the right hand on the flank, when the signs say so. The character's arms are
  // set once per change (the bones start from their hanging pose); the procedural arms every frame.
  useEffect(() => {
    if (character) poseCharacterArms(character, pose.arms)
  }, [character, pose.arms, heightScale])

  // Legs: seated on the couch or standing. Set once per change, like the arms.
  useEffect(() => {
    if (character) poseCharacterLegs(character, seated)
  }, [character, seated, heightScale])

  // How far the character moved down when seated (its standing holder height is CHARACTER_FEET_Y*(1-s)).
  const characterDrop = character && seated ? seatedHolderY(character, heightScale) - CHARACTER_FEET_Y * (1 - heightScale) : 0
  const characterShiftZ = character && seated ? seatedHolderZ(heightScale, character.userData.kneeZ) : 0

  // Paints the decals on the visible skin (or clothing) at the sign points. They sit in the figure
  // root, so they move with it, and they are rebuilt only when the plan changes.
  useEffect(() => {
    const plan = JSON.parse(decalKey)
    const pointAt = (x, y) => (character ? characterMarkerPosition(x, y, heightScale, characterDrop, characterShiftZ) : figureMarkerPosition(x, y, { sex, child }, seated))
    const parts = buildDecals(character || built.body, plan, pointAt)
    built.root.add(parts.group)
    return () => parts.dispose()
  }, [built, character, heightScale, decalKey, sex, child, seated, characterDrop, characterShiftZ]) // eslint-disable-line react-hooks/exhaustive-deps

  const placed = useMemo(
    () => markers.map(m => {
      const p = character ? characterMarkerPosition(m.x, m.y, heightScale, characterDrop, characterShiftZ) : figureMarkerPosition(m.x, m.y, { sex, child }, seated)
      // the badge sits beside the marker, on the side of the body the marker is on;
      // head markers (flat y above the chin) push the badge further out and up so it never covers the face
      const side = p.x >= 0 ? 1 : -1
      const head = m.y < 80
      const badge = head ? [p.x + side * 0.56, p.y + 0.4, p.z + 0.12] : [p.x + side * 0.46, p.y + 0.28, p.z + 0.1]
      return { id: m.id, number: m.number, label: m.label, text: m.text, p, badge }
    }),
    [markers, sex, child, character, heightScale, seated, characterDrop, characterShiftZ],
  )

  // Posture (arch, slump, shiver) is set every frame, also with reduced motion, so it never piles up.
  useFrame(state => {
    const t = state.clock.getElapsedTime()
    const period = reduceMotion ? null : breathingPeriod
    if (period) {
      // Breathing lifts the chest and shoulders slightly; the head and legs stay still.
      const s = Math.sin((2 * Math.PI * t) / period)
      built.chest.scale.set(1 + 0.012 * s, 1 + 0.025 * s, 1 + 0.018 * s)
    } else {
      built.chest.scale.set(1, 1, 1)
    }
    // A loaded character breathes through its spine bones instead of the procedural chest. The
    // arch and the head slump are added on top of that, bone by bone.
    if (character) {
      breatheCharacter(character, t, breathingPeriod)
      applyCharacterPosture(character, pose)
    }
    built.upper.rotation.x = trunkAngle(pose)
    built.root.position.x = reduceMotion ? 0 : shiverOffset(pose, t)
    if (reduceMotion) {
      built.head.rotation.set(0, 0, 0)
      built.body.rotation.z = 0
    } else {
      // Idle motion: slow head turn, a small weight shift through the trunk, arms that drift a little
      // and regular blinks.
      built.head.rotation.y = 0.05 * Math.sin(t * 0.5)
      built.head.rotation.x = 0.02 * Math.sin(t * 0.37)
      built.body.rotation.z = 0.008 * Math.sin(t * 0.23)
      applyBlink(built, t)
    }
    poseArms(built, pose.arms, t, reduceMotion)
    built.head.rotation.x += pose.slump
    placeBadges(state, placed, chips)
    if (audit) publishAudit(state, built, character, placed, pose, cues, seq)
  })

  return (
    <group>
      <primitive object={built.root} />
      {/* one marker per visible sign, placed in front of the body */}
      {/* each marker has a numbered badge (the same number as the list under the figure) on a leader line */}
      {placed.map(({ id, p, badge }) => (
        <group key={id}>
          <mesh position={[p.x, p.y, p.z]} name={`sign-${id}`} castShadow={false}>
            <sphereGeometry args={[0.03, 14, 10]} />
            <meshStandardMaterial color={MARK} emissive={MARK} emissiveIntensity={0.6} />
          </mesh>
          <Line points={[[p.x, p.y, p.z], badge]} color={MARK} lineWidth={1.5} />
        </group>
      ))}
    </group>
  )
}

export function BodyCanvas({ markers, breathingPeriod, sex, child, cues = [], reduceMotion, character, heightScale = 1, fullBody = false, severity = 0.5, seated = false }) {
  // With a character the camera frames the face and upper body, or the whole body when a leg sign
  // shows, or the seated figure on the couch; without one, the whole body.
  // A sign below the waist (forearm, skin, burn, leg) is out of the upper frame, so the whole body is framed then.
  const wide = fullBody || (character && markers.some(m => m.y > UPPER_FRAME_MAX_FLAT_Y))
  const frame = seated ? seatedFrame() : character ? (wide ? fullCharacterFrame() : upperFrame(heightScale)) : fullFrame(child)
  return (
    <Canvas
      shadows
      camera={{ position: cameraPosition(frame), fov: 30 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      onCreated={({ gl }) => {
        // Softer shadow edges, at a small cost (one shadow map, 512 pixels square).
        gl.shadowMap.type = THREE.PCFSoftShadowMap
      }}
      aria-label="Patient body, drawn in 3D"
      role="img"
    >
      {/* three-point light: a warm key from the upper front with a soft shadow, a cool fill from
          the left, a cyan rim from behind, and a soft sky and ground light */}
      <hemisphereLight args={['#dbe9ff', '#1a2440', 0.8]} />
      <directionalLight
        position={[0.9, 4.6, 3.4]}
        intensity={1.5}
        color="#fff4e8"
        castShadow
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
        shadow-camera-left={-2}
        shadow-camera-right={2}
        shadow-camera-top={3}
        shadow-camera-bottom={-3}
        shadow-camera-near={1}
        shadow-camera-far={12}
        shadow-bias={-0.0008}
        shadow-radius={4}
      />
      <directionalLight position={[-3, 1.5, 3]} intensity={0.7} color="#a8c8ff" />
      <directionalLight position={[0, 2.5, -4]} intensity={1.2} color="#7fe7ff" />
      <CameraFrame targetY={frame.targetY} distance={frame.distance} azimuth={frame.azimuth} lift={frame.lift} />
      <Figure
        markers={markers}
        breathingPeriod={breathingPeriod}
        sex={sex}
        child={child}
        cues={cues}
        reduceMotion={reduceMotion}
        character={character}
        heightScale={heightScale}
        severity={severity}
        seated={seated}
      />
    </Canvas>
  )
}

// Catches any 3D failure (no WebGL, lost context, shader error) so the page keeps working.
export class BodyErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    // Nothing is sent anywhere. The flat figure takes over.
  }
  render() {
    if (this.state.failed) return this.props.fallback
    return this.props.children
  }
}

// `character` is an optional three.js object the caller has already loaded (see swapCharacter).
// This component loads nothing itself.
export default function CausalBody3D({ markers, breathingPeriod, fallback, variant = {}, cues = [], reduceMotion = false, character = null, fullBody = false, severity = 0.5, seated = false }) {
  const sex = variant.sex === 'female' ? 'female' : 'male'
  const child = Boolean(variant.child)
  const heightScale = Number.isFinite(variant.heightScale) ? variant.heightScale : characterHeightScale(variant, null)
  return (
    <div className="causal-body3d">
      <BodyErrorBoundary fallback={fallback}>
        <BodyCanvas
          markers={markers}
          breathingPeriod={breathingPeriod}
          sex={sex}
          child={child}
          cues={cues}
          reduceMotion={reduceMotion}
          character={character}
          heightScale={heightScale}
          fullBody={fullBody}
          severity={severity}
          seated={seated}
        />
      </BodyErrorBoundary>
    </div>
  )
}
