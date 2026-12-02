'use client'
// Procedural adult body for the causal player. Built only from Three.js primitives:
// no model files, no textures, nothing from /public. Budget: about 1,500 triangles,
// 14 meshes, device pixel ratio capped at 1.5. Markers come from markerPlacements(),
// the same list the flat figure and the sign list use. Breathing speed comes from the
// case respiratory rate. If WebGL fails, the error boundary shows the flat figure instead.
import { Component, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { figurePointTo3D } from '../src/engine/body.js'

const BODY = '#2c4670'
const EDGE = '#3a5a8c'
const MARK = '#ffc24b'

function Figure({ markers, breathingPeriod }) {
  const chest = useRef()
  const mats = useMemo(() => ({
    body: { color: BODY, roughness: 0.8 },
    edge: { color: EDGE, roughness: 0.7 },
  }), [])

  useFrame(state => {
    if (!chest.current || !breathingPeriod) return
    const t = state.clock.getElapsedTime()
    chest.current.scale.set(1 + 0.012 * Math.sin((2 * Math.PI * t) / breathingPeriod), 1 + 0.025 * Math.sin((2 * Math.PI * t) / breathingPeriod), 1)
  })

  return (
    <group>
      {/* head and neck */}
      <mesh position={[0, 1.68, 0]}>
        <sphereGeometry args={[0.24, 16, 12]} />
        <meshStandardMaterial {...mats.body} />
      </mesh>
      <mesh position={[0, 1.46, 0]}>
        <cylinderGeometry args={[0.08, 0.09, 0.14, 10]} />
        <meshStandardMaterial {...mats.edge} />
      </mesh>
      {/* torso, scaled from the chest so the breathing moves the upper body */}
      <group ref={chest} position={[0, 0.73, 0]}>
        <mesh>
          <boxGeometry args={[0.76, 1.3, 0.4]} />
          <meshStandardMaterial {...mats.body} />
        </mesh>
      </group>
      {/* arms, slightly away from the body */}
      <mesh position={[-0.61, 0.69, 0]} rotation={[0, 0, 0.12]}>
        <capsuleGeometry args={[0.13, 1.0, 4, 8]} />
        <meshStandardMaterial {...mats.edge} />
      </mesh>
      <mesh position={[0.61, 0.69, 0]} rotation={[0, 0, -0.12]}>
        <capsuleGeometry args={[0.13, 1.0, 4, 8]} />
        <meshStandardMaterial {...mats.edge} />
      </mesh>
      {/* legs */}
      <mesh position={[-0.19, -0.9, 0]}>
        <capsuleGeometry args={[0.15, 1.5, 4, 8]} />
        <meshStandardMaterial {...mats.body} />
      </mesh>
      <mesh position={[0.19, -0.9, 0]}>
        <capsuleGeometry args={[0.15, 1.5, 4, 8]} />
        <meshStandardMaterial {...mats.body} />
      </mesh>
      {/* one marker per visible sign, placed in front of the body */}
      {markers.map(m => {
        const p = figurePointTo3D(m.x, m.y)
        return (
          <mesh key={m.id} position={[p.x, p.y, 0.3]} name={`sign-${m.id}`}>
            <sphereGeometry args={[0.07, 12, 10]} />
            <meshStandardMaterial color={MARK} emissive={MARK} emissiveIntensity={0.6} />
          </mesh>
        )
      })}
    </group>
  )
}

export function BodyCanvas({ markers, breathingPeriod }) {
  return (
    <Canvas
      camera={{ position: [0, 0.2, 4.4], fov: 34 }}
      dpr={[1, 1.5]}
      gl={{ antialias: false, powerPreference: 'low-power' }}
      aria-label="Patient body, drawn in 3D"
      role="img"
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[2, 3, 4]} intensity={0.8} />
      <Figure markers={markers} breathingPeriod={breathingPeriod} />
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

export default function CausalBody3D({ markers, breathingPeriod, fallback }) {
  return (
    <div className="causal-body3d">
      <BodyErrorBoundary fallback={fallback}>
        <BodyCanvas markers={markers} breathingPeriod={breathingPeriod} />
      </BodyErrorBoundary>
    </div>
  )
}
