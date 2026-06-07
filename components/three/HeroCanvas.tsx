'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import FloatingGeometry from './FloatingGeometry';

/**
 * components/three/HeroCanvas.tsx
 * Purpose: Full-screen WebGL Background Canvas.
 * Initializes R3F, camera projections, particle systems, and mounts wireframe geometries.
 */

function ParticleSystem(): React.JSX.Element {
  const pointsRef = useRef<THREE.Points>(null);
  const particleCount = 2000;

  // Pre-generate coordinate positions spread wide across the camera sight lines
  const positions = useMemo(() => {
    const coords = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i++) {
      coords[i] = (Math.random() - 0.5) * 12; // Range of -6 to 6
    }
    return coords;
  }, []);

  // Frame tick animation for particle drift and mouse-parallax shifting
  useFrame((state) => {
    if (!pointsRef.current) return;
    const elapsedTime = state.clock.getElapsedTime();

    // Subtle drift rotation over time
    pointsRef.current.rotation.y = elapsedTime * 0.012;
    pointsRef.current.rotation.x = elapsedTime * 0.006;

    // Shift coordinates based on mouse position relative to center [-1, 1]
    const targetX = state.pointer.x * 0.35;
    const targetY = state.pointer.y * 0.35;

    // Linearly interpolate current position towards target pointer position for lag delay
    pointsRef.current.position.x += (targetX - pointsRef.current.position.x) * 0.03;
    pointsRef.current.position.y += (targetY - pointsRef.current.position.y) * 0.03;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.015}
        color="#ffffff"
        sizeAttenuation={true}
        transparent={true}
        opacity={0.35}
      />
    </points>
  );
}

export default function HeroCanvas(): React.JSX.Element {
  const [mounted, setMounted] = useState(false);

  // Trigger client-only mount rendering to avoid SSR issues with Canvas context
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="absolute inset-0 bg-[#000000] -z-10" />;
  }

  return (
    <div className="absolute inset-0 w-full h-full -z-10 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1} />
        <ParticleSystem />
        <FloatingGeometry />
      </Canvas>
    </div>
  );
}
