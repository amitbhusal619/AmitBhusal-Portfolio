'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';

/**
 * components/ui/SplitText.tsx
 * Purpose: Word-by-word staggered text animator.
 * Splits incoming text into words, creating organic fade/translate entries.
 */

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
}

/**
 * SplitText Component
 * @param props - Component properties.
 */
export default function SplitText({ text, className = '', delay = 0 }: SplitTextProps): React.JSX.Element {
  const words = text.split(' ');

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: delay,
      },
    },
  };

  const wordVariants: Variants = {
    hidden: { 
      opacity: 0, 
      y: '40%' 
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: [0.16, 1, 0.3, 1], // Smooth custom bezier curve
      },
    },
  };

  return (
    <motion.span
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={`inline-block ${className}`}
    >
      {words.map((word, index) => (
        <span key={index} className="inline-block overflow-hidden mr-[0.25em] py-1">
          <motion.span variants={wordVariants} className="inline-block">
            {word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
