'use client';

import React from 'react';

/**
 * components/ui/NoiseOverlay.tsx
 * Purpose: Full-screen SVG film grain texture overlay.
 * Renders an SVG with feTurbulence filter at 3.5% opacity to add subtle digital texture.
 */

export default function NoiseOverlay(): React.JSX.Element {
  return (
    <div 
      className="fixed inset-0 pointer-events-none z-[999] w-full h-full"
      aria-hidden="true"
    >
      <svg className="w-full h-full opacity-[var(--noise-opacity)]">
        <filter id="noiseFilter">
          <feTurbulence 
            type="fractalNoise" 
            baseFrequency="0.65" 
            numOctaves="3" 
            stitchTiles="stitch" 
          />
          <feColorMatrix 
            type="matrix" 
            values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.85 0"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
      </svg>
    </div>
  );
}
