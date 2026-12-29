"use client";

import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";

function ChromeChain() {
  const chain = useRef<Group>(null);

  useFrame(({ clock }) => {
    if (!chain.current) return;
    const elapsed = clock.getElapsedTime();
    chain.current.rotation.y = elapsed * 0.13;
    chain.current.rotation.z = Math.sin(elapsed * 0.3) * 0.09;
  });

  return (
    <group ref={chain}>
      <mesh position={[-1.22, 0.1, 0]} rotation={[0.08, 0.22, 0.88]}>
        <torusGeometry args={[0.82, 0.21, 28, 80]} />
        <meshPhysicalMaterial color="#dce4eb" metalness={0.94} roughness={0.2} clearcoat={1} clearcoatRoughness={0.12} />
      </mesh>
      <mesh position={[0, 0, 0.06]} rotation={[1.45, 0.18, 0.12]}>
        <torusGeometry args={[0.82, 0.21, 28, 80]} />
        <meshPhysicalMaterial color="#9eaab6" metalness={0.96} roughness={0.16} clearcoat={1} clearcoatRoughness={0.1} />
      </mesh>
      <mesh position={[1.22, -0.08, 0]} rotation={[0.08, -0.24, 0.88]}>
        <torusGeometry args={[0.82, 0.21, 28, 80]} />
        <meshPhysicalMaterial color="#eef3f8" metalness={0.92} roughness={0.23} clearcoat={1} clearcoatRoughness={0.14} />
      </mesh>
      <mesh position={[0.1, 1.42, -0.32]} rotation={[0.4, 0.3, 0.2]}>
        <icosahedronGeometry args={[0.34, 2]} />
        <meshStandardMaterial color="#ff4147" metalness={0.72} roughness={0.24} />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      className="hero-canvas"
      camera={{ position: [0, 0, 7.2], fov: 42 }}
      dpr={[1, 1.35]}
      gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
      performance={{ min: 0.55 }}
    >
      <ambientLight intensity={0.72} />
      <directionalLight position={[4, 5, 6]} intensity={3.3} color="#ffffff" />
      <pointLight position={[-4, -2, 3]} intensity={2.4} color="#83dfff" />
      <pointLight position={[2, 2, -3]} intensity={2.1} color="#ff4147" />
      <Float speed={1.05} rotationIntensity={0.16} floatIntensity={0.28}>
        <ChromeChain />
      </Float>
    </Canvas>
  );
}
