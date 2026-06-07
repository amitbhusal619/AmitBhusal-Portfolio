'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import GlitchText from '../ui/GlitchText';
import ScrollReveal from '../ui/ScrollReveal';
import { personalInfo, experiences } from '../../lib/data';

/**
 * components/sections/About.tsx
 * Purpose: Detailed bio, timeline milestones, and statistical accomplishments.
 * Implements native CSS scroll-driven animation drawing and CSS Houdini gradient borders.
 */

export default function About(): React.JSX.Element {
  return (
    <section className="min-h-screen w-full bg-black py-32 px-6 flex items-center justify-center relative select-none">
      
      {/* Container */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[0.75fr_1.25fr] gap-16 lg:gap-24 relative z-10">
        
        {/* Left Column: Profile Avatar + Scroll Timeline */}
        <div className="flex flex-col items-start w-full">
          
          {/* Avatar Frame */}
          <ScrollReveal delay={0.1} direction="down">
            <div className="relative w-[240px] h-[280px] p-[2px] overflow-hidden profile-clip-frame bg-transparent mb-12">
              <div className="absolute inset-0 z-0 profile-border-rotating opacity-75" />
              <div className="relative w-full h-full bg-bg-primary overflow-hidden profile-clip-frame flex items-center justify-center z-10">
                <Image
                  src="/images/profile.jpg"
                  alt="Amit Bhusal"
                  width={240}
                  height={280}
                  className="w-full h-full object-cover grayscale scale-105"
                />
              </div>
            </div>
          </ScrollReveal>

          {/* Timeline Milestones - Scroll Driven Drawing */}
          <div className="relative pl-6 w-full flex flex-col gap-10">
            {/* The absolute timeline wire line that fills height on scroll */}
            <div className="absolute left-0 top-2 bottom-2 w-[1px] bg-border-subtle">
              <div className="absolute top-0 left-0 w-full bg-white scroll-trigger-line scroll-trigger-line" />
            </div>

            {/* Render Timeline Items */}
            {experiences.map((exp, index) => (
              <div key={exp.id} className="relative group flex flex-col items-start select-none">
                
                {/* Node Dot */}
                <div className="absolute left-[-29px] top-1.5 w-[10px] h-[10px] rounded-full border border-border-subtle bg-black group-hover:bg-white group-hover:border-white transition-colors duration-300" />
                
                <span className="font-mono text-[11px] text-text-muted uppercase tracking-wider mb-1">
                  {exp.period}
                </span>
                <h4 className="font-syne text-[16px] font-bold text-white mb-1">
                  {exp.title}
                </h4>
                <p className="font-mono text-[12px] text-text-secondary mb-2">
                  {exp.company}
                </p>
                <p className="font-sans text-[13px] text-text-secondary leading-relaxed font-light">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>

        </div>

        {/* Right Column: Bio Details, Heading, Stats */}
        <div className="flex flex-col justify-start">
          
          {/* Section Label */}
          <span className="font-mono text-xs text-text-muted uppercase tracking-[0.2em] mb-4 block">
            {"// ABOUT"}
          </span>

          {/* Glitch Heading on Hover */}
          <h2 className="font-syne text-[36px] md:text-[52px] font-black text-white leading-tight mb-8">
            <GlitchText text="Amit Bhusal" />
          </h2>

          {/* ── SUPABASE PLACEHOLDER ──────────────────────
           * TODO: Replace static bio text below with a dynamic fetch:
           * const { data } = await supabase.from('profile').select('bio').single()
           * Add 'profile' table in Supabase: id, bio, tagline, updated_at
           * ─────────────────────────────────────────────── */}
          <div className="font-sans text-[16px] md:text-[18px] text-text-secondary leading-relaxed space-y-6 max-w-[620px] font-light mb-12">
            {personalInfo.bio.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Stat Cards Row - Houdini Animated Gradient Borders */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full mt-auto">
            {personalInfo.stats.map((stat, index) => (
              <ScrollReveal key={index} delay={index * 0.15}>
                <div className="p-[1px] relative overflow-hidden bg-border-subtle rounded-lg transition-all duration-300 group h-full">
                  {/* Conic glowing gradient rotating on hover (Houdini) */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 profile-border-rotating -z-10" />
                  
                  {/* Card Inner */}
                  <div className="bg-bg-card p-6 rounded-lg h-full w-full flex flex-col justify-between select-none">
                    <span className="font-syne text-3xl md:text-4xl font-extrabold text-white block mb-2">
                      {stat.value}
                    </span>
                    <span className="font-mono text-[10px] md:text-[11px] text-text-secondary uppercase tracking-wider">
                      {stat.label}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

        </div>

      </div>

    </section>
  );
}
