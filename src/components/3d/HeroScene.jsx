import { Component, Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, RoundedBox } from '@react-three/drei'

function CoreShape() {
  const group = useRef()

  useFrame((state, delta) => {
    if (!group.current) return
    group.current.rotation.y += delta * 0.18
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.45) * 0.08
  })

  return (
    <group ref={group}>
      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
        <RoundedBox args={[2.25, 2.25, 2.25]} radius={0.35} smoothness={5}>
          <meshStandardMaterial
            color="#6366f1"
            roughness={0.18}
            metalness={0.18}
          />
        </RoundedBox>
        <RoundedBox
          args={[1.4, 0.65, 0.12]}
          radius={0.12}
          smoothness={4}
          position={[0, 0.25, 1.16]}
        >
          <meshStandardMaterial color="#ffffff" roughness={0.3} />
        </RoundedBox>
        <RoundedBox
          args={[0.9, 0.16, 0.13]}
          radius={0.08}
          smoothness={4}
          position={[-0.16, 0.34, 1.24]}
        >
          <meshStandardMaterial color="#a5b4fc" />
        </RoundedBox>
        <RoundedBox
          args={[0.62, 0.16, 0.13]}
          radius={0.08}
          smoothness={4}
          position={[-0.3, 0.05, 1.24]}
        >
          <meshStandardMaterial color="#c4b5fd" />
        </RoundedBox>
      </Float>

      <Float speed={1.8} floatIntensity={1.2}>
        <mesh position={[-2.05, 1.35, 0]}>
          <icosahedronGeometry args={[0.3, 0]} />
          <meshStandardMaterial color="#38bdf8" roughness={0.25} />
        </mesh>
      </Float>
      <Float speed={1.25} floatIntensity={1}>
        <mesh position={[2.05, -1.25, 0.25]}>
          <torusGeometry args={[0.33, 0.11, 16, 32]} />
          <meshStandardMaterial color="#c084fc" roughness={0.25} />
        </mesh>
      </Float>
      <Float speed={1.5} floatIntensity={0.8}>
        <RoundedBox
          args={[0.85, 0.55, 0.12]}
          radius={0.12}
          position={[1.9, 1.35, -0.3]}
        >
          <meshStandardMaterial color="#ffffff" roughness={0.25} />
        </RoundedBox>
      </Float>
    </group>
  )
}

function SceneFallback() {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="h-40 w-40 rotate-12 rounded-[2.5rem] bg-gradient-to-br from-blue-500 to-purple-600 shadow-2xl shadow-purple-500/40" />
    </div>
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
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 6.8], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
        >
          <ambientLight intensity={1.5} />
          <directionalLight position={[4, 5, 4]} intensity={3.5} color="#ffffff" />
          <pointLight position={[-4, -2, 2]} intensity={16} color="#60a5fa" />
          <pointLight position={[4, 1, 2]} intensity={14} color="#c084fc" />
          <CoreShape />
        </Canvas>
      </Suspense>
    </WebGLErrorBoundary>
  )
}

export default HeroScene
