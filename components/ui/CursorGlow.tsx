'use client';

import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * components/ui/CursorGlow.tsx
 * Purpose: Custom mouse-following radial white glow trail.
 * Uses high-performance Framer Motion springs to prevent constant React re-renders on mousemove.
 */

export default function CursorGlow(): React.JSX.Element {
  const mouseX = useMotionValue(-150);
  const mouseY = useMotionValue(-150);

  // Smooth spring configuration to create a slight elastic lag trailing the cursor
  const springConfig = { damping: 40, stiffness: 250, mass: 0.6 };
  const glowX = useSpring(mouseX, springConfig);
  const glowY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Center the 300px x 300px glow circle on the cursor coordinates
      mouseX.set(e.clientX - 150);
      mouseY.set(e.clientY - 150);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="fixed top-0 left-0 w-[300px] h-[300px] rounded-full pointer-events-none z-[998] cursor-glow-element hidden md:block"
      style={{
        x: glowX,
        y: glowY,
        background: 'radial-gradient(circle, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0) 70%)',
      }}
    />
  );
}
