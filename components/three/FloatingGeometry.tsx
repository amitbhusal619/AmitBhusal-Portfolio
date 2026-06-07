'use client';

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * components/three/FloatingGeometry.tsx
 * Purpose: Rotating wireframe geometry for the hero section background.
 * Renders a slow-rotating icosahedron mesh with subtle opacity in 3D space.
 */

export default function FloatingGeometry(): React.JSX.Element {
  const meshRef = useRef<THREE.Mesh>(null);

  // Rotate the icosahedron slowly on every render frame
  useFrame((state) => {
    if (!meshRef.current) return;
    const elapsedTime = state.clock.getElapsedTime();
    meshRef.current.rotation.x = elapsedTime * 0.05;
    meshRef.current.rotation.y = elapsedTime * 0.03;
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -0.5]}>
      {/* 2.5 size with 1 subdivision for clear architectural wireframe segments */}
      <icosahedronGeometry args={[2.5, 1]} />
      <meshBasicMaterial
        color="#ffffff"
        wireframe={true}
        transparent={true}
        opacity={0.04}
      />
    </mesh>
  );
}
