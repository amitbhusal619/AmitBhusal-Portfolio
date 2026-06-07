'use client';

import React, { useRef, useState, MouseEvent } from 'react';

/**
 * components/ui/TiltCard.tsx
 * Purpose: 3D perspective tilt card that rotates slightly towards the user's cursor.
 * Implements smooth transition resets on exit and a translateZ lift for inner contents.
 */

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * TiltCard Component
 * @param props - Component properties.
 */
export default function TiltCard({ children, className = '' }: TiltCardProps): React.JSX.Element {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const { left, top, width, height } = card.getBoundingClientRect();
    
    // Position of mouse cursor relative to the card bounds
    const x = e.clientX - left;
    const y = e.clientY - top;

    // Normalize coordinates to ranges from -0.5 to 0.5 relative to center
    const normalizedX = (x / width) - 0.5;
    const normalizedY = (y / height) - 0.5;

    // Apply scaling factor (max 10 degrees tilt rotation)
    setRotate({
      x: -normalizedY * 10,
      y: normalizedX * 10,
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`rounded-xl border border-border-subtle bg-bg-card transition-all ${className}`}
      style={{
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) translateY(${isHovered ? -6 : 0}px)`,
        transformStyle: 'preserve-3d',
        // Clear transition on hover so the card follows the cursor instantly
        transition: isHovered 
          ? 'box-shadow 0.3s ease, border-color 0.3s ease' 
          : 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.5s ease, border-color 0.5s ease',
        boxShadow: isHovered 
          ? '0 12px 40px rgba(255, 255, 255, 0.05)' 
          : '0 0 0 rgba(0, 0, 0, 0)',
      }}
    >
      {/* translateZ forces the inner content to pop out in 3D space */}
      <div style={{ transform: 'translateZ(20px)', transformStyle: 'preserve-3d' }} className="h-full w-full">
        {children}
      </div>
    </div>
  );
}
