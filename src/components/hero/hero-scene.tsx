"use client";

import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";

const linkPositions = [-2.45, -1.22, 0, 1.22, 2.45] as const;

function ChromeChain() {
  const chain = useRef<Group>(null);

  useFrame(({ clock }) => {
    if (!chain.current) return;
    const elapsed = clock.getElapsedTime();
    chain.current.rotation.y = Math.sin(elapsed * 0.22) * 0.12;
    chain.current.rotation.z = -0.16 + Math.sin(elapsed * 0.28) * 0.075;
    chain.current.position.y = Math.sin(elapsed * 0.48) * 0.12;
  });

  return (
    <group ref={chain}>
      {linkPositions.map((x, index) => (
        <mesh
          key={x}
          position={[x, Math.sin(index * 0.8) * 0.12, index % 2 === 0 ? 0 : 0.08]}
          rotation={[0.08, index % 2 === 0 ? 0.22 : 1.18, 0.82]}
        >
          <torusGeometry args={[0.78, 0.18, 28, 80]} />
          <meshPhysicalMaterial
            color={index % 2 === 0 ? "#dce7ef" : "#aab8c5"}
            metalness={0.98}
            roughness={0.13}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </mesh>
      ))}
      <mesh position={[0.18, 1.28, -0.48]} rotation={[0.35, 0.45, 0.2]}>
        <icosahedronGeometry args={[0.3, 1]} />
        <meshStandardMaterial color="#ff2945" metalness={0.84} roughness={0.2} emissive="#4a0613" />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      className="hero-canvas"
      camera={{ position: [0, 0, 8.2], fov: 39 }}
      dpr={[1, 1.25]}
      gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
      performance={{ min: 0.55 }}
    >
      <ambientLight intensity={0.62} />
      <directionalLight position={[3, 5, 7]} intensity={4.1} color="#f5fbff" />
      <pointLight position={[-4, -1, 3]} intensity={3.2} color="#72efff" />
      <pointLight position={[3, 2, -3]} intensity={3.4} color="#ff1e3c" />
      <pointLight position={[0, -4, 2]} intensity={1.1} color="#dbe9ff" />
      <Float speed={0.8} rotationIntensity={0.05} floatIntensity={0.2}>
        <ChromeChain />
      </Float>
    </Canvas>
  );
}
