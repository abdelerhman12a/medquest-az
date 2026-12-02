'use client'
// Procedural body for the causal player. Built in code only (see ./body/buildBody.js): no model
// files, no textures from disk, nothing from /public. Markers come from figureMarkerPosition(),
// the same list the flat figure and the sign list use. Breathing speed comes from the case
// respiratory rate, and a gentle idle sway runs unless the member asked for reduced motion.
// Sign cues (pale, flushed, sweaty, bluish, spots and so on) change the body; see bodyCues().
// If WebGL fails, the error boundary shows the flat figure instead.
import { Component, useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { figureMarkerPosition } from '../src/engine/body.js'
import { buildFigure, disposeFigure } from './body/buildBody.js'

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

function Figure({ markers, breathingPeriod, sex, child, cues, reduceMotion }) {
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

  const placed = useMemo(
    () => markers.map(m => ({ id: m.id, p: figureMarkerPosition(m.x, m.y, { sex, child }) })),
    [markers, sex, child],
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
    built.head.rotation.y = 0.05 * Math.sin(t * 0.5)
    built.head.rotation.x = 0.02 * Math.sin(t * 0.37)
    built.armL.rotation.x = 0.02 * Math.sin(t * 0.6)
    built.armR.rotation.x = -0.02 * Math.sin(t * 0.6)
  })

  return (
    <group>
      <primitive object={built.root} />
      {/* one marker per visible sign, placed in front of the body */}
      {placed.map(({ id, p }) => (
        <mesh key={id} position={[p.x, p.y, p.z]} name={`sign-${id}`} castShadow={false}>
          <sphereGeometry args={[0.055, 16, 12]} />
          <meshStandardMaterial color={MARK} emissive={MARK} emissiveIntensity={0.6} />
        </mesh>
      ))}
    </group>
  )
}

export function BodyCanvas({ markers, breathingPeriod, sex, child, cues = [], reduceMotion }) {
  // A child is about 0.56 of adult height, so the camera comes closer to fill the same frame.
  const distance = child ? 5.3 : 8.2
  return (
    <Canvas
      shadows
      camera={{ position: [0, 0.05, distance], fov: 30 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      aria-label="Patient body, drawn in 3D"
      role="img"
    >
      {/* soft sky and ground light, a warm key with a soft shadow, a cool fill and a cyan rim */}
      <hemisphereLight args={['#dbe9ff', '#1a2440', 0.75]} />
      <directionalLight
        position={[2.5, 3.5, 4]}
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
      />
      <directionalLight position={[-3, 1.5, 3]} intensity={0.55} color="#a8c8ff" />
      <directionalLight position={[0, 2.5, -4]} intensity={1.1} color="#7fe7ff" />
      <Figure
        markers={markers}
        breathingPeriod={breathingPeriod}
        sex={sex}
        child={child}
        cues={cues}
        reduceMotion={reduceMotion}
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

export default function CausalBody3D({ markers, breathingPeriod, fallback, variant = {}, cues = [], reduceMotion = false }) {
  const sex = variant.sex === 'female' ? 'female' : 'male'
  const child = Boolean(variant.child)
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
        />
      </BodyErrorBoundary>
    </div>
  )
}
