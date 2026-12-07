import { Suspense, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import type * as THREE from 'three'

interface ArchitectureSceneProps {
  code: string
}

function FamilyMesh({ code }: ArchitectureSceneProps) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    if (!groupRef.current) return
    const tx = state.pointer.y * 0.12
    const ty = state.pointer.x * 0.16
    groupRef.current.rotation.x += (tx - groupRef.current.rotation.x) * 0.03
    groupRef.current.rotation.y +=
      delta * 0.12 + (ty - groupRef.current.rotation.y) * 0.02
  })

  return (
    <group ref={groupRef} rotation={[0.18, -0.32, 0.06]}>
      {code === 'A' && (
        /* Layered storefront architecture */
        <>
          <mesh position={[0.2, 0.1, -0.2]}>
            <boxGeometry args={[2.2, 1.5, 0.08]} />
            <meshStandardMaterial color="#E7DFD1" roughness={0.72} metalness={0.04} />
          </mesh>
          <mesh position={[-0.25, -0.2, 0.25]}>
            <boxGeometry args={[1.6, 1.1, 0.08]} />
            <meshStandardMaterial color="#B59A78" roughness={0.65} metalness={0.08} />
          </mesh>
          <mesh position={[0.65, -0.45, 0.55]}>
            <boxGeometry args={[0.7, 0.9, 0.1]} />
            <meshStandardMaterial color="#A65D48" roughness={0.58} metalness={0.06} />
          </mesh>
        </>
      )}

      {code === 'B' && (
        /* Interlocking digital architecture */
        <>
          <mesh position={[-0.35, 0.15, 0]} rotation={[0.2, 0.4, 0]}>
            <boxGeometry args={[1.4, 1.4, 0.12]} />
            <meshStandardMaterial color="#30332D" roughness={0.55} metalness={0.18} />
          </mesh>
          <mesh position={[0.4, -0.15, 0.2]} rotation={[-0.15, -0.35, 0.2]}>
            <boxGeometry args={[1.35, 1.35, 0.12]} />
            <meshStandardMaterial color="#B59A78" roughness={0.62} metalness={0.1} />
          </mesh>
        </>
      )}

      {code === 'C' && (
        /* Sculptural kinetic rings */
        <>
          <mesh>
            <torusGeometry args={[1.15, 0.12, 32, 96]} />
            <meshStandardMaterial color="#B59A78" roughness={0.6} metalness={0.12} />
          </mesh>
          <mesh rotation={[Math.PI / 2.6, 0.4, 0]}>
            <torusGeometry args={[0.82, 0.07, 28, 84]} />
            <meshStandardMaterial color="#A65D48" roughness={0.55} metalness={0.08} />
          </mesh>
        </>
      )}

      {code === 'D' && (
        /* Expressive typographic sculpture */
        <>
          <mesh position={[0, 0, -0.15]}>
            <cylinderGeometry args={[1.05, 1.05, 0.12, 48]} />
            <meshStandardMaterial color="#E7DFD1" roughness={0.75} metalness={0.04} />
          </mesh>
          <mesh position={[0.35, 0.25, 0.28]}>
            <sphereGeometry args={[0.36, 32, 32]} />
            <meshStandardMaterial color="#A65D48" roughness={0.58} metalness={0.06} />
          </mesh>
        </>
      )}

      {code === 'E' && (
        /* Two connected structures with a bridging plane */
        <>
          <mesh position={[-0.85, 0, 0]}>
            <boxGeometry args={[0.8, 1.4, 0.4]} />
            <meshStandardMaterial color="#E7DFD1" roughness={0.72} metalness={0.04} />
          </mesh>
          <mesh position={[0, 0, 0.15]}>
            <boxGeometry args={[1.3, 0.14, 0.22]} />
            <meshStandardMaterial color="#A65D48" roughness={0.58} metalness={0.08} />
          </mesh>
          <mesh position={[0.85, 0, 0]}>
            <boxGeometry args={[0.8, 1.4, 0.4]} />
            <meshStandardMaterial color="#30332D" roughness={0.55} metalness={0.15} />
          </mesh>
        </>
      )}

      {code === 'F' && (
        /* Responsive modular architecture */
        <>
          <mesh position={[-0.5, 0.4, 0]}>
            <boxGeometry args={[0.75, 0.75, 0.35]} />
            <meshStandardMaterial color="#30332D" roughness={0.55} metalness={0.15} />
          </mesh>
          <mesh position={[0.45, 0.35, 0.18]}>
            <boxGeometry args={[0.65, 0.65, 0.35]} />
            <meshStandardMaterial color="#B59A78" roughness={0.65} metalness={0.08} />
          </mesh>
          <mesh position={[0.1, -0.45, 0.32]}>
            <boxGeometry args={[0.85, 0.55, 0.35]} />
            <meshStandardMaterial color="#A65D48" roughness={0.58} metalness={0.06} />
          </mesh>
        </>
      )}
    </group>
  )
}

/**
 * Partially hidden 3D architectural artwork emerging from section edges.
 * Automatically simplifies to a lightweight SVG architectural form on mobile or reduced-motion.
 */
export function ServiceArchitecture3D({ code }: ArchitectureSceneProps) {
  const [enable3D] = useState(() => {
    if (typeof window === 'undefined') return false
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return !reduced && window.innerWidth >= 768
  })

  if (!enable3D) {
    return (
      <div
        aria-hidden="true"
        className="w-full h-[360px] sm:h-[460px] flex items-center justify-end opacity-90 pointer-events-none"
      >
        <svg viewBox="0 0 320 320" className="w-64 sm:w-80 h-64 sm:h-80" fill="none">
          <rect x="70" y="30" width="220" height="160" fill="#E7DFD1" stroke="#C8BBA6" strokeWidth="1.5" />
          <rect x="30" y="90" width="200" height="140" fill="#F2EEE4" stroke="#30332D" strokeWidth="1.5" />
          <circle cx="210" cy="180" r="64" stroke="#B59A78" strokeWidth="10" />
          <rect x="195" y="120" width="70" height="90" fill="#A65D48" fillOpacity="0.88" />
        </svg>
      </div>
    )
  }

  return (
    <div aria-hidden="true" className="w-full h-[360px] sm:h-[460px] pointer-events-none">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 3.6], fov: 38 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={1.1} color="#F2EEE4" />
        <directionalLight position={[4, 5, 4]} intensity={1.3} color="#FFF8EC" />
        <directionalLight position={[-3, -2, 2]} intensity={0.4} color="#C8BBA6" />
        <Suspense fallback={null}>
          <FamilyMesh code={code} />
        </Suspense>
      </Canvas>
    </div>
  )
}
