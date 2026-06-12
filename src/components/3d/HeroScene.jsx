import { Component, Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'

const particles = [
  [-2.8, 1.7, -1.2, 0.08, '#60a5fa'],
  [2.7, 1.4, -1.5, 0.06, '#c084fc'],
  [-2.5, -1.7, -0.8, 0.05, '#a5b4fc'],
  [2.9, -1.5, -1.1, 0.08, '#38bdf8'],
  [0.2, 2.3, -2, 0.05, '#e879f9'],
  [-0.5, -2.2, -1.5, 0.06, '#818cf8'],
]

function Atmosphere() {
  const group = useRef()
  const ring = useRef()

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.z += delta * 0.025
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.08
    }
    if (ring.current) ring.current.rotation.z -= delta * 0.04
  })

  return (
    <group>
      <group ref={group}>
        {particles.map(([x, y, z, size, color]) => (
          <mesh key={`${x}-${y}`} position={[x, y, z]}>
            <sphereGeometry args={[size, 12, 12]} />
            <meshBasicMaterial color={color} transparent opacity={0.8} />
          </mesh>
        ))}
        <mesh position={[-2.2, 0.4, -2]} rotation={[1.2, 0.3, 0.2]}>
          <torusGeometry args={[0.55, 0.015, 8, 48]} />
          <meshBasicMaterial color="#60a5fa" transparent opacity={0.28} />
        </mesh>
      </group>
      <mesh ref={ring} position={[2.1, -0.35, -2]} rotation={[1.1, 0.2, 0]}>
        <torusGeometry args={[0.72, 0.012, 8, 64]} />
        <meshBasicMaterial color="#c084fc" transparent opacity={0.25} />
      </mesh>
    </group>
  )
}

function SceneFallback() {
  return (
    <div className="h-full w-full bg-[radial-gradient(circle_at_25%_30%,rgba(96,165,250,0.16),transparent_28%),radial-gradient(circle_at_75%_70%,rgba(192,132,252,0.18),transparent_30%)]" />
  )
}

class WebGLErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? <SceneFallback /> : this.props.children
  }
}

function HeroScene() {
  return (
    <WebGLErrorBoundary>
      <Suspense fallback={<SceneFallback />}>
        <Canvas
          dpr={[1, 1.25]}
          camera={{ position: [0, 0, 6], fov: 45 }}
          gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
        >
          <Atmosphere />
        </Canvas>
      </Suspense>
    </WebGLErrorBoundary>
  )
}

export default HeroScene
