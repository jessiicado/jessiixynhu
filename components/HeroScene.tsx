"use client"

import { Suspense } from "react"
import { Canvas } from "@react-three/fiber"
import { Environment, ContactShadows } from "@react-three/drei"
import { useScroll, useTransform, motion } from "framer-motion"
import MetalHeart from "./MetalHeart"

function SceneLoader() {
  return (
    <mesh>
      <sphereGeometry args={[0.5, 16, 16]} />
      <meshStandardMaterial color="#444" wireframe />
    </mesh>
  )
}

export default function HeroScene() {
  const { scrollYProgress } = useScroll()

  // Parallax: canvas drifts up slower than scroll
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.85])

  return (
    <motion.div
      style={{ y, opacity, scale }}
      className="fixed inset-0 -z-10 pointer-events-none"
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        {/* Lighting for metallic effect */}
        <ambientLight intensity={0.2} />
        <spotLight
          position={[10, 10, 10]}
          intensity={2}
          color="#ffffff"
          castShadow
        />
        <spotLight
          position={[-8, -4, 6]}
          intensity={0.8}
          color="#4060ff"
        />
        <pointLight position={[0, -4, 0]} intensity={0.5} color="#203080" />

        {/* Studio environment for realistic reflections */}
        <Environment preset="studio" />

        <Suspense fallback={<SceneLoader />}>
          <MetalHeart />
          <ContactShadows
            position={[0, -2.5, 0]}
            opacity={0.3}
            blur={2.5}
            far={10}
          />
        </Suspense>
      </Canvas>
    </motion.div>
  )
}