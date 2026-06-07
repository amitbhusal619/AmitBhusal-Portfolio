'use client';

import React from 'react';

/**
 * components/ui/GlitchText.tsx
 * Purpose: Cyberpunk CSS text glitch effect on mouse hover.
 * Renders multiple stacked text layers with CSS clip-paths and animated keyframe translations.
 */

interface GlitchTextProps {
  text: string;
  className?: string;
}

/**
 * GlitchText Component
 * @param props - Component properties.
 */
export default function GlitchText({ text, className = '' }: GlitchTextProps): React.JSX.Element {
  return (
    <span className={`relative inline-block group cursor-default overflow-hidden ${className}`}>
      {/* Base Text Layer */}
      <span className="relative z-10 transition-transform duration-300 group-hover:scale-[1.02] block">
        {text}
      </span>
      
      {/* Glitch Overlay 1 - Top slice (Red / Magenta) */}
      <span 
        className="absolute inset-0 z-0 text-red-500 opacity-0 group-hover:opacity-75 pointer-events-none select-none transition-opacity duration-150 top-slice"
        style={{ 
          clipPath: 'polygon(0 0, 100% 0, 100% 35%, 0 35%)',
        }}
      >
        {text}
      </span>

      {/* Glitch Overlay 2 - Middle slice (Cyan) */}
      <span 
        className="absolute inset-0 z-0 text-cyan-400 opacity-0 group-hover:opacity-75 pointer-events-none select-none transition-opacity duration-150 mid-slice"
        style={{ 
          clipPath: 'polygon(0 35%, 100% 35%, 100% 70%, 0 70%)',
        }}
      >
        {text}
      </span>

      {/* Glitch Overlay 3 - Bottom slice (White / Grey) */}
      <span 
        className="absolute inset-0 z-0 text-white opacity-0 group-hover:opacity-60 pointer-events-none select-none transition-opacity duration-150 bottom-slice"
        style={{ 
          clipPath: 'polygon(0 70%, 100% 70%, 100% 100%, 0 100%)',
        }}
      >
        {text}
      </span>

      {/* Inline styles mapping keyframes for standard CSS engines */}
      <style>{`
        @keyframes glitch-top {
          0% { transform: translate(0); }
          20% { transform: translate(-3px, 2px); }
          40% { transform: translate(-3px, -2px); }
          60% { transform: translate(3px, 2px); }
          80% { transform: translate(3px, -2px); }
          100% { transform: translate(0); }
        }
        @keyframes glitch-mid {
          0% { transform: translate(0); }
          25% { transform: translate(3px, -3px); }
          50% { transform: translate(-3px, 3px); }
          75% { transform: translate(3px, 3px); }
          100% { transform: translate(0); }
        }
        @keyframes glitch-bottom {
          0% { transform: translate(0); }
          15% { transform: translate(-1px, 2px); }
          45% { transform: translate(2px, -1px); }
          75% { transform: translate(-2px, -2px); }
          100% { transform: translate(0); }
        }
        .group:hover .top-slice {
          animation: glitch-top 0.25s steps(2, end) infinite;
        }
        .group:hover .mid-slice {
          animation: glitch-mid 0.2s steps(2, end) infinite;
        }
        .group:hover .bottom-slice {
          animation: glitch-bottom 0.3s steps(2, end) infinite;
        }
      `}</style>
    </span>
  );
}
