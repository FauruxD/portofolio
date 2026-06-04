import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

function seededRandom(seed) {
  const value = Math.sin(seed * 999.91) * 10000
  return value - Math.floor(value)
}

function useIsSmallScreen() {
  const [isSmall, setIsSmall] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)')
    const sync = () => setIsSmall(media.matches)

    sync()
    media.addEventListener('change', sync)

    return () => media.removeEventListener('change', sync)
  }, [])

  return isSmall
}

function ParticleField({ count }) {
  const pointsRef = useRef(null)

  const positions = useMemo(() => {
    const values = new Float32Array(count * 3)

    for (let index = 0; index < count; index += 1) {
      const radius = 2.4 + seededRandom(index + 1) * 2.2
      const theta = seededRandom(index + 13) * Math.PI * 2
      const phi = Math.acos(2 * seededRandom(index + 29) - 1)

      values[index * 3] = radius * Math.sin(phi) * Math.cos(theta)
      values[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      values[index * 3 + 2] = radius * Math.cos(phi)
    }

    return values
  }, [count])

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.025
      pointsRef.current.rotation.x += delta * 0.01
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#d8d8d8"
        size={0.014}
        transparent
        opacity={0.28}
        sizeAttenuation
      />
    </points>
  )
}

function OrbitRings() {
  const ringsRef = useRef(null)

  useFrame((_, delta) => {
    if (ringsRef.current) {
      ringsRef.current.rotation.x += delta * 0.08
      ringsRef.current.rotation.z -= delta * 0.05
    }
  })

  return (
    <group ref={ringsRef}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.75, 0.006, 8, 128]} />
        <meshBasicMaterial color="#f1f1f1" transparent opacity={0.26} />
      </mesh>
      <mesh rotation={[0.95, 0.45, 0.2]}>
        <torusGeometry args={[1.42, 0.005, 8, 128]} />
        <meshBasicMaterial color="#9d9d9d" transparent opacity={0.22} />
      </mesh>
      <mesh rotation={[0.25, 1.15, 0.85]}>
        <torusGeometry args={[2.05, 0.004, 8, 128]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.16} />
      </mesh>
    </group>
  )
}

function SatelliteBlocks() {
  const blocksRef = useRef(null)

  useFrame((_, delta) => {
    if (blocksRef.current) {
      blocksRef.current.rotation.y -= delta * 0.16
    }
  })

  const blocks = [
    { position: [1.8, 0.72, -0.4], scale: 0.18 },
    { position: [-1.45, -0.9, 0.35], scale: 0.14 },
    { position: [-1.75, 0.55, -0.6], scale: 0.11 },
    { position: [1.2, -1.05, 0.55], scale: 0.13 },
  ]

  return (
    <group ref={blocksRef}>
      {blocks.map((block) => (
        <mesh
          key={block.position.join('-')}
          position={block.position}
          scale={block.scale}
          rotation={[0.6, 0.35, 0.15]}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            color="#cfcfcf"
            metalness={0.68}
            roughness={0.3}
          />
        </mesh>
      ))}
    </group>
  )
}

function GeometricObject() {
  const groupRef = useRef(null)
  const knotRef = useRef(null)
  const { pointer } = useThree()

  useFrame((_, delta) => {
    if (!groupRef.current) {
      return
    }

    groupRef.current.rotation.y += delta * 0.22
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      pointer.y * 0.22,
      0.035,
    )
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      -pointer.x * 0.18,
      0.035,
    )

    if (knotRef.current) {
      knotRef.current.rotation.x += delta * 0.28
      knotRef.current.rotation.z -= delta * 0.18
    }
  })

  return (
    <Float speed={1.35} rotationIntensity={0.28} floatIntensity={0.55}>
      <group ref={groupRef}>
        <OrbitRings />
        <mesh scale={1.05}>
          <icosahedronGeometry args={[1.15, 2]} />
          <meshStandardMaterial
            color="#a7a7a7"
            metalness={0.72}
            roughness={0.32}
            wireframe
            transparent
            opacity={0.34}
          />
        </mesh>
        <mesh ref={knotRef} scale={0.72}>
          <torusKnotGeometry args={[0.78, 0.18, 160, 22]} />
          <MeshDistortMaterial
            color="#e7e7e7"
            metalness={0.85}
            roughness={0.2}
            distort={0.16}
            speed={1.1}
          />
        </mesh>
        <SatelliteBlocks />
      </group>
    </Float>
  )
}

function Scene({ isSmall }) {
  return (
    <>
      <color attach="background" args={['#070707']} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 5]} intensity={1.8} color="#ffffff" />
      <pointLight position={[-3, -1.5, 2]} intensity={1.5} color="#8d8d8d" />
      <pointLight position={[2.6, -2.2, -3]} intensity={1} color="#ffffff" />
      <ParticleField count={isSmall ? 55 : 150} />
      <GeometricObject />
    </>
  )
}

function HeroScene() {
  const isSmall = useIsSmallScreen()

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, isSmall ? 5.3 : 4.4], fov: isSmall ? 42 : 46 }}
        dpr={isSmall ? [1, 1.15] : [1, 1.6]}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
        }}
      >
        <Scene isSmall={isSmall} />
      </Canvas>
    </div>
  )
}

export default HeroScene
