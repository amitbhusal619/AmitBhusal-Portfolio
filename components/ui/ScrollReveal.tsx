'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';

/**
 * components/ui/ScrollReveal.tsx
 * Purpose: Framer Motion scroll-triggered wrapper.
 * Fades and translates content upwards/sideways once the user scrolls it into the viewport.
 */

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  duration?: number;
}

/**
 * ScrollReveal Component
 * @param props - Component properties.
 */
export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  duration = 0.8,
}: ScrollRevealProps): React.JSX.Element {
  
  // Set starting offsets depending on animation directions
  const offsetValue = 40;
  const initialY = direction === 'up' ? offsetValue : direction === 'down' ? -offsetValue : 0;
  const initialX = direction === 'left' ? offsetValue : direction === 'right' ? -offsetValue : 0;

  const revealVariants: Variants = {
    hidden: { 
      opacity: 0, 
      y: initialY, 
      x: initialX 
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration: duration,
        delay: delay,
        ease: [0.16, 1, 0.3, 1], // Sleek, modern easing curve
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10% 0px' }}
      variants={revealVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
}
