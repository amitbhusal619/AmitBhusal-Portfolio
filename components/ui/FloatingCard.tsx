'use client';

import React from 'react';
import { motion } from 'framer-motion';

/**
 * components/ui/FloatingCard.tsx
 * Purpose: Antigravity levitation wrapper providing slow sine-wave Y-axis floating animations.
 * Allows custom delay, duration, and amplitude to create organic floating feels.
 */

interface FloatingCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  amplitude?: number;
}

/**
 * FloatingCard Component
 * @param props - Component properties.
 */
export default function FloatingCard({
  children,
  className = '',
  delay = 0,
  duration = 5,
  amplitude = 8,
}: FloatingCardProps): React.JSX.Element {
  return (
    <motion.div
      animate={{
        y: [0, -amplitude, 0],
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        repeatType: 'mirror',
        ease: 'easeInOut',
        delay: delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
