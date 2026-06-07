'use client';

import React, { useRef, useState, MouseEvent } from 'react';
import { motion } from 'framer-motion';

/**
 * components/ui/MagneticButton.tsx
 * Purpose: Proximity-attracted button component.
 * Calculates cursor distance from button center and physically shifts the element using Framer Motion.
 */

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

/**
 * MagneticButton Component
 * @param props - Component properties.
 */
export default function MagneticButton({
  children,
  className = '',
  onClick,
  type = 'button',
  disabled = false,
}: MagneticButtonProps): React.JSX.Element {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    
    // Compute the distance from mouse to the center of the button
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);

    // Apply a factor (0.35) so the element doesn't shift too violently
    setPosition({ x: x * 0.35, y: y * 0.35 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.button
      ref={buttonRef}
      type={type}
      onClick={onClick}
      disabled={disabled}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      className={`relative inline-flex items-center justify-center select-none ${className}`}
    >
      {children}
    </motion.button>
  );
}
