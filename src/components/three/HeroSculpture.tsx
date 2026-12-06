import { Suspense, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import type * as THREE from 'three'

function SculpturalArchitecture() {
  const groupRef = useRef<THREE.Group>(null)
  const innerRef = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    if (!groupRef.current || !innerRef.current) return
    const targetX = state.pointer.y * 0.16
    const targetY = state.pointer.x * 0.22
    groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.04
    groupRef.current.rotation.y += delta * 0.16 + (targetY - groupRef.current.rotation.y) * 0.02
    innerRef.current.rotation.z -= delta * 0.12
  })

  return (
    <group ref={groupRef} rotation={[0.24, -0.35, 0.08]}>
      {/* Outer matte natural sand ring */}
      <mesh>
        <torusGeometry args={[1.28, 0.16, 36, 120]} />
        <meshStandardMaterial
          color="#B59A78"
          roughness={0.68}
          metalness={0.06}
        />
      </mesh>

      {/* Inner warm ivory clay ring */}
      <mesh ref={innerRef} rotation={[Math.PI / 3, 0.4, 0]}>
        <torusGeometry args={[0.88, 0.08, 28, 96]} />
        <meshStandardMaterial
          color="#E7DFD1"
          roughness={0.78}
          metalness={0.03}
        />
      </mesh>

      {/* Restrained terracotta accent bead */}
      <mesh position={[0.98, 0.56, 0.34]}>
        <sphereGeometry args={[0.14, 32, 32]} />
        <meshStandardMaterial
          color="#A65D48"
          roughness={0.62}
          metalness={0.05}
        />
      </mesh>

      {/* Subtle translucent architectural plane */}
      <mesh rotation={[-0.3, 0.2, 0.1]} position={[0, 0, -0.15]}>
        <cylinderGeometry args={[0.62, 0.62, 0.04, 48]} />
        <meshPhysicalMaterial
          color="#F2EEE4"
          roughness={0.25}
          transmission={0.38}
          thickness={0.4}
          transparent
          opacity={0.75}
        />
      </mesh>
    </group>
  )
}

/**
 * Single restrained React Three Fiber object for the Hero.
 * Falls back to a crisp editorial SVG architectural ring on reduced-motion or narrow viewports.
 */
export function HeroSculpture() {
  const [enable3D] = useState(() => {
    if (typeof window === 'undefined') return false
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return !reduced && window.innerWidth >= 768
  })

  if (!enable3D) {
    return (
      <div
        aria-hidden="true"
        className="w-full h-full flex items-center justify-center"
      >
        <svg viewBox="0 0 220 220" className="w-44 h-44 opacity-90">
          <circle
            cx="110"
            cy="110"
            r="76"
            fill="none"
            stroke="#B59A78"
            strokeWidth="14"
          />
          <ellipse
            cx="110"
            cy="110"
            rx="54"
            ry="26"
            transform="rotate(-24 110 110)"
            fill="none"
            stroke="#E7DFD1"
            strokeWidth="8"
          />
          <circle cx="164" cy="68" r="10" fill="#A65D48" />
        </svg>
      </div>
    )
  }

  return (
    <div aria-hidden="true" className="w-full h-full">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 4.3], fov: 36 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={1.15} color="#F2EEE4" />
        <directionalLight position={[4, 5, 4]} intensity={1.35} color="#FFF8EC" />
        <directionalLight position={[-4, -2, 2]} intensity={0.45} color="#C8BBA6" />
        <Suspense fallback={null}>
          <SculpturalArchitecture />
        </Suspense>
      </Canvas>
    </div>
  )
}
