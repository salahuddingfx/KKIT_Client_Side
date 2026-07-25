"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

export default function TechSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const outerSphereRef = useRef<THREE.Mesh>(null);

  // Generate random particles for the digital network
  const count = 300;
  const positions = React.useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
      arr[i] = (Math.random() - 0.5) * 8;
    }
    return arr;
  }, []);

  useFrame((state) => {
    const elapsedTime = state.clock.getElapsedTime();

    // Rotate core sphere
    if (meshRef.current) {
      meshRef.current.rotation.x = elapsedTime * 0.15;
      meshRef.current.rotation.y = elapsedTime * 0.2;
    }

    // Rotate outer wireframe sphere
    if (outerSphereRef.current) {
      outerSphereRef.current.rotation.x = elapsedTime * -0.05;
      outerSphereRef.current.rotation.y = elapsedTime * -0.08;
    }

    // Rotate particle cloud and respond to cursor
    if (particlesRef.current) {
      particlesRef.current.rotation.y = elapsedTime * 0.05;
      particlesRef.current.rotation.x = (state.pointer.y * Math.PI) * 0.05;
      particlesRef.current.rotation.y += (state.pointer.x * Math.PI) * 0.05;
    }
  });

  return (
    <group>
      {/* Lightings */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[2, 5, 2]} intensity={2.5} color="#dc2626" />
      <pointLight position={[-3, -3, -3]} intensity={1.5} color="#ef4444" />

      {/* Inner Glowing Core */}
      <Sphere ref={meshRef} args={[1.5, 64, 64]} scale={1}>
        <MeshDistortMaterial
          color="#dc2626"
          attach="material"
          distort={0.4}
          speed={2.2}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>

      {/* Outer Wireframe Sphere */}
      <Sphere ref={outerSphereRef} args={[2.5, 16, 16]}>
        <meshBasicMaterial
          color="#dc2626"
          wireframe
          transparent
          opacity={0.12}
        />
      </Sphere>

      {/* Digital Network Particle Cloud */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
            count={count}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          color="#dc2626"
          sizeAttenuation
          transparent
          opacity={0.6}
        />
      </points>
    </group>
  );
}
