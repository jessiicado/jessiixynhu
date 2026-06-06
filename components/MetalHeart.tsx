"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { MeshDistortMaterial, Sphere, Torus, Float } from "@react-three/drei"
import * as THREE from "three"

export default function MetalHeart() {
  const groupRef = useRef<THREE.Group>(null)
  const torusRef = useRef<THREE.Mesh>(null)
  const innerRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.elapsedTime

    // Slow base rotation
    groupRef.current.rotation.y = t * 0.15
    groupRef.current.rotation.x = Math.sin(t * 0.3) * 0.12

    // Counter-rotate the torus ring
    if (torusRef.current) {
      torusRef.current.rotation.z = t * 0.4
      torusRef.current.rotation.x = t * 0.2
    }

    // Inner orb subtle pulse
    if (innerRef.current) {
      const scale = 1 + Math.sin(t * 1.5) * 0.05
      innerRef.current.scale.setScalar(scale)
    }
  })

  return (
    <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.6}>
      <group ref={groupRef}>
        {/* Main metallic core sphere */}
        <Sphere args={[1.2, 128, 128]}>
          <MeshDistortMaterial
            color="#8a8a9a"
            metalness={1}
            roughness={0.08}
            distort={0.18}
            speed={1.5}
            envMapIntensity={2}
          />
        </Sphere>

        {/* Inner glowing orb */}
        <mesh ref={innerRef}>
          <sphereGeometry args={[0.7, 64, 64]} />
          <meshStandardMaterial
            color="#c0c8e0"
            metalness={0.9}
            roughness={0.05}
            emissive="#304060"
            emissiveIntensity={0.4}
          />
        </mesh>

        {/* Orbiting torus ring */}
        <Torus ref={torusRef} args={[1.9, 0.06, 16, 120]}>
          <meshStandardMaterial
            color="#a0b0d0"
            metalness={1}
            roughness={0.05}
            emissive="#1a2840"
            emissiveIntensity={0.3}
          />
        </Torus>

        {/* Second tilted torus ring */}
        <Torus args={[2.4, 0.035, 16, 120]} rotation={[Math.PI / 3, 0, Math.PI / 4]}>
          <meshStandardMaterial
            color="#909090"
            metalness={1}
            roughness={0.1}
          />
        </Torus>

        {/* Small satellite spheres orbiting */}
        {[0, 1, 2, 3, 4].map((i) => {
          const angle = (i / 5) * Math.PI * 2
          return (
            <mesh
              key={i}
              position={[
                Math.cos(angle) * 2.1,
                Math.sin(angle * 0.5) * 0.4,
                Math.sin(angle) * 2.1,
              ]}
            >
              <sphereGeometry args={[0.06, 16, 16]} />
              <meshStandardMaterial
                color="#d0d8f0"
                metalness={1}
                roughness={0.0}
                emissive="#2040a0"
                emissiveIntensity={0.5}
              />
            </mesh>
          )
        })}
      </group>
    </Float>
  )
}