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
import { figureMarkerPosition, characterMarkerPosition, characterHeightScale } from '../src/engine/body.js'
import { buildFigure, disposeFigure, swapCharacter, applyBlink } from './body/buildBody.js'
import { breatheCharacter, CHARACTER_HEIGHT, CHARACTER_FEET_Y } from './body/characterPose.js'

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

// Sets the camera aim and distance. Runs when the framing changes (the character arrives).
function CameraFrame({ targetY, distance }) {
  const { camera } = useThree()
  useEffect(() => {
    camera.position.set(0, targetY + 0.05, distance)
    camera.lookAt(0, targetY, 0)
  }, [camera, targetY, distance])
  return null
}

function Figure({ markers, breathingPeriod, sex, child, cues, reduceMotion, character, heightScale }) {
  const cueKey = cues.join(',')
  const built = useMemo(() => {
    const shadowTexture = makeShadowTexture()
    const list = cueKey ? cueKey.split(',') : []
    return { ...buildFigure({ sex, child }, { shadowTexture, cues: list }), shadowTexture }
    // cueKey stands for cues: the figure is rebuilt only when the visible cues change.
  }, [sex, child, cueKey]) // eslint-disable-line react-hooks/exhaustive-deps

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
    holder.position.y = CHARACTER_FEET_Y * (1 - heightScale)
    holder.add(character)
    const restore = swapCharacter(built, holder)
    return () => { restore(); holder.remove(character) }
  }, [built, character, heightScale])

  const placed = useMemo(
    () => markers.map(m => ({
      id: m.id,
      p: character ? characterMarkerPosition(m.x, m.y, heightScale) : figureMarkerPosition(m.x, m.y, { sex, child }),
    })),
    [markers, sex, child, character, heightScale],
  )

  useFrame(state => {
    if (reduceMotion) return
    const t = state.clock.getElapsedTime()
    if (breathingPeriod) {
      // Breathing lifts the chest and shoulders slightly; the head and legs stay still.
      const s = Math.sin((2 * Math.PI * t) / breathingPeriod)
      built.chest.scale.set(1 + 0.012 * s, 1 + 0.025 * s, 1 + 0.018 * s)
    } else {
      built.chest.scale.set(1, 1, 1)
    }
    // A loaded character breathes through its spine bones instead of the procedural chest.
    if (character) breatheCharacter(character, t, breathingPeriod)
    // Idle motion: slow head turn, a small weight shift through the trunk, arms that drift a little
    // and regular blinks.
    built.head.rotation.y = 0.05 * Math.sin(t * 0.5)
    built.head.rotation.x = 0.02 * Math.sin(t * 0.37)
    built.body.rotation.z = 0.008 * Math.sin(t * 0.23)
    built.armL.rotation.x = 0.02 * Math.sin(t * 0.6)
    built.armR.rotation.x = -0.02 * Math.sin(t * 0.6)
    applyBlink(built, t)
  })

  return (
    <group>
      <primitive object={built.root} />
      {/* one marker per visible sign, placed in front of the body */}
      {placed.map(({ id, p }) => (
        <mesh key={id} position={[p.x, p.y, p.z]} name={`sign-${id}`} castShadow={false}>
          <sphereGeometry args={[0.03, 14, 10]} />
          <meshStandardMaterial color={MARK} emissive={MARK} emissiveIntensity={0.6} />
        </mesh>
      ))}
    </group>
  )
}

export function BodyCanvas({ markers, breathingPeriod, sex, child, cues = [], reduceMotion, character, heightScale = 1 }) {
  // With a character the camera frames the face and upper body; without one, the whole body.
  const frame = character ? upperFrame(heightScale) : fullFrame(child)
  return (
    <Canvas
      shadows
      camera={{ position: [0, frame.targetY + 0.05, frame.distance], fov: 30 }}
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
      <hemisphereLight args={['#dbe9ff', '#1a2440', 0.7]} />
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
      <directionalLight position={[-3, 1.5, 3]} intensity={0.55} color="#a8c8ff" />
      <directionalLight position={[0, 2.5, -4]} intensity={1.1} color="#7fe7ff" />
      <CameraFrame targetY={frame.targetY} distance={frame.distance} />
      <Figure
        markers={markers}
        breathingPeriod={breathingPeriod}
        sex={sex}
        child={child}
        cues={cues}
        reduceMotion={reduceMotion}
        character={character}
        heightScale={heightScale}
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
export default function CausalBody3D({ markers, breathingPeriod, fallback, variant = {}, cues = [], reduceMotion = false, character = null }) {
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
        />
      </BodyErrorBoundary>
    </div>
  )
}
