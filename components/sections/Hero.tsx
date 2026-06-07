'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import HeroCanvas from '../three/HeroCanvas';
import SplitText from '../ui/SplitText';
import MagneticButton from '../ui/MagneticButton';
import FloatingCard from '../ui/FloatingCard';

/**
 * components/sections/Hero.tsx
 * Purpose: Hero landing banner.
 * Composes the WebGL 3D canvas backdrop, typography entrance states, and magnetic actions.
 */

export default function Hero(): React.JSX.Element {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-black py-20">
      
      {/* 3D Canvas Background */}
      <HeroCanvas />

      {/* Grid Container */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-16 items-center w-full z-10 relative">
        
        {/* Left Column: Heading, Subtext, and CTA */}
        <div className="flex flex-col items-start text-left">
          
          {/* Availability Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 150, delay: 0.2 }}
            className="flex items-center gap-2 border border-border-subtle bg-[#0d0d0d] px-3.5 py-1.5 rounded-full mb-6 select-none"
          >
            {/* Pulsing Green Dot */}
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="font-mono text-[10px] md:text-[11px] uppercase tracking-[0.15em] text-white font-medium">
              Available for Work
            </span>
          </motion.div>

          {/* Staggered Heading */}
          <h1 className="font-syne text-[40px] md:text-[56px] lg:text-[72px] font-black text-white leading-[1.05] tracking-tight mb-6 flex flex-col">
            <SplitText text="I Don't Just Write Code." delay={0.4} />
            <SplitText text="I Craft Digital Worlds." delay={1.1} />
          </h1>

          {/* Fading Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 1.8 }}
            className="font-sans text-[16px] md:text-[18px] text-text-secondary leading-relaxed max-w-[480px] mb-8 font-light"
          >
            Full Stack Developer turning complex problems into elegant, fast, and scalable web experiences — built from Butwal for the world.
          </motion.p>

          {/* Magnetic CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 2.1 }}
            className="flex flex-wrap items-center gap-4 w-full sm:w-auto"
          >
            <Link href="/projects" className="w-full sm:w-auto">
              <MagneticButton className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-white/95 text-black font-sans font-semibold text-sm uppercase tracking-wider rounded-none">
                View My Work
              </MagneticButton>
            </Link>

            <Link href="/contact" className="w-full sm:w-auto">
              <MagneticButton className="w-full sm:w-auto px-8 py-4 border border-white hover:bg-white/5 text-white font-sans font-semibold text-sm uppercase tracking-wider rounded-none">
                Get In Touch
              </MagneticButton>
            </Link>
          </motion.div>

        </div>

        {/* Right Column: Architectural Profile Image */}
        <div className="flex justify-center items-center relative select-none">
          
          {/* Conic rotating border parent frame */}
          <div className="relative w-[320px] h-[380px] p-[2px] overflow-hidden profile-clip-frame bg-transparent">
            {/* The rotating gradient layer */}
            <div className="absolute inset-0 z-0 profile-border-rotating opacity-80" />
            
            {/* Mask Inner Container */}
            <div className="relative w-full h-full bg-bg-primary overflow-hidden profile-clip-frame flex items-center justify-center z-10">
              <Image
                src="/images/profile.jpg"
                alt="Amit Bhusal"
                width={320}
                height={380}
                priority
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-in-out scale-105 hover:scale-100"
              />
            </div>
          </div>

          {/* Soft back-glow drop shadow beneath frame */}
          <div className="absolute inset-0 w-[320px] h-[380px] bg-white/[0.04] blur-2xl rounded-lg pointer-events-none -z-10 translate-y-4" />

          {/* Hovering Tech Badge Pills */}
          {/* React */}
          <FloatingCard 
            delay={0.1} 
            amplitude={6} 
            duration={4} 
            className="absolute top-[10%] left-[-15%] md:left-[-18%] z-20"
          >
            <div className="bg-[#0b0b0b] border border-border-subtle hover:border-text-primary px-3 py-1.5 flex items-center gap-1.5 shadow-lg select-none">
              <span className="text-cyan-400 font-bold text-[10px]">●</span>
              <span className="font-mono text-[10px] text-text-secondary uppercase tracking-widest font-semibold">React</span>
            </div>
          </FloatingCard>

          {/* Next.js */}
          <FloatingCard 
            delay={0.6} 
            amplitude={8} 
            duration={5} 
            className="absolute bottom-[20%] left-[-10%] md:left-[-12%] z-20"
          >
            <div className="bg-[#0b0b0b] border border-border-subtle hover:border-text-primary px-3 py-1.5 flex items-center gap-1.5 shadow-lg select-none">
              <span className="text-white font-bold text-[10px]">▲</span>
              <span className="font-mono text-[10px] text-text-secondary uppercase tracking-widest font-semibold">Next.js 14</span>
            </div>
          </FloatingCard>

          {/* TypeScript */}
          <FloatingCard 
            delay={1.2} 
            amplitude={7} 
            duration={4.5} 
            className="absolute top-[-5%] right-[10%] z-20"
          >
            <div className="bg-[#0b0b0b] border border-border-subtle hover:border-text-primary px-3 py-1.5 flex items-center gap-1.5 shadow-lg select-none">
              <span className="text-blue-500 font-bold text-[10px]">■</span>
              <span className="font-mono text-[10px] text-text-secondary uppercase tracking-widest font-semibold">TypeScript</span>
            </div>
          </FloatingCard>

          {/* Node.js */}
          <FloatingCard 
            delay={1.8} 
            amplitude={9} 
            duration={6} 
            className="absolute bottom-[5%] right-[-5%] z-20"
          >
            <div className="bg-[#0b0b0b] border border-border-subtle hover:border-text-primary px-3 py-1.5 flex items-center gap-1.5 shadow-lg select-none">
              <span className="text-green-500 font-bold text-[10px]">◆</span>
              <span className="font-mono text-[10px] text-text-secondary uppercase tracking-widest font-semibold">Node.js</span>
            </div>
          </FloatingCard>

          {/* Supabase */}
          <FloatingCard 
            delay={2.4} 
            amplitude={5} 
            duration={3.8} 
            className="absolute top-[40%] right-[-15%] md:right-[-18%] z-20"
          >
            <div className="bg-[#0b0b0b] border border-border-subtle hover:border-text-primary px-3 py-1.5 flex items-center gap-1.5 shadow-lg select-none">
              <span className="text-emerald-400 font-bold text-[10px]">❖</span>
              <span className="font-mono text-[10px] text-text-secondary uppercase tracking-widest font-semibold">Supabase</span>
            </div>
          </FloatingCard>

        </div>

      </div>

    </section>
  );
}
