'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import ScrollReveal from '../ui/ScrollReveal';
import GlitchText from '../ui/GlitchText';
import { skills } from '../../lib/data';

/**
 * components/sections/Skills.tsx
 * Purpose: Professional skills metrics and animated orbit.
 * Combines Framer Motion scroll entry width animators, CSS container queries, and a pure CSS-based orbiting particle ring.
 */

interface SkillBarProps {
  name: string;
  level: number;
}

/**
 * SkillBar Component
 * Animates skill bar width from 0 to value on scroll entry
 */
function SkillBar({ name, level }: SkillBarProps): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });

  return (
    <div ref={ref} className="w-full flex flex-col gap-2 select-none">
      <div className="flex justify-between font-mono text-[11px] uppercase tracking-wider">
        <span className="text-white">{name}</span>
        <span className="text-text-secondary">{level}%</span>
      </div>
      
      {/* Outer track */}
      <div className="w-full h-3 bg-bg-card border border-border-subtle p-[1.5px] rounded-none overflow-hidden">
        {/* Animated fill */}
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="h-full bg-white relative shadow-[inset_0_0_4px_rgba(255,255,255,0.4)]"
        />
      </div>
    </div>
  );
}

export default function Skills(): React.JSX.Element {
  // Categorize local skills
  const frontendSkills = skills.filter((s) => s.category === 'frontend');
  const backendSkills = skills.filter((s) => s.category === 'backend');
  const devopsSkills = skills.filter((s) => s.category === 'tools-devops');

  // Icons array for CSS orbit display
  const orbitItems = [
    { label: 'React', offset: '0deg' },
    { label: 'Next.js', offset: '45deg' },
    { label: 'TS', offset: '90deg' },
    { label: 'Node', offset: '135deg' },
    { label: 'SupaDB', offset: '180deg' },
    { label: 'Docker', offset: '225deg' },
    { label: 'Git', offset: '270deg' },
    { label: 'CSS', offset: '315deg' }
  ];

  return (
    <section className="min-h-screen w-full bg-black py-32 px-6 flex flex-col items-center justify-center relative select-none">
      
      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Header Title */}
        <div className="mb-16">
          <span className="font-mono text-xs text-text-muted uppercase tracking-[0.2em] mb-4 block">
            {"// EXPERIENCE METRICS"}
          </span>
          <h2 className="font-syne text-[36px] md:text-[52px] font-black text-white leading-tight">
            <GlitchText text="Technical Arsenal" />
          </h2>
        </div>

        {/* ── SUPABASE PLACEHOLDER ──────────────────────
         * TODO: Fetch skills dynamically:
         * const { data: skills } = await supabase.from('skills').select('*')
         * Add 'skills' table: id, name, category, level (0-100), icon_url
         * ─────────────────────────────────────────────── */}

        {/* Container Queries Wrap Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-16 lg:gap-24 items-start">
          
          {/* Skill progress bars grouped */}
          <div className="space-y-10">
            
            {/* Frontend group */}
            <div className="skills-category-wrapper border border-border-subtle p-6 bg-[#030303]">
              <h3 className="font-syne text-[18px] font-bold text-white uppercase tracking-wider mb-6 border-b border-border-subtle pb-2 select-none">
                Frontend Architecture
              </h3>
              {/* Container Query target grid */}
              <div className="skills-grid-inner grid grid-cols-1 gap-6">
                {frontendSkills.map((sk) => (
                  <SkillBar key={sk.id} name={sk.name} level={sk.level} />
                ))}
              </div>
            </div>

            {/* Backend group */}
            <div className="skills-category-wrapper border border-border-subtle p-6 bg-[#030303]">
              <h3 className="font-syne text-[18px] font-bold text-white uppercase tracking-wider mb-6 border-b border-border-subtle pb-2 select-none">
                Backend Systems
              </h3>
              <div className="skills-grid-inner grid grid-cols-1 gap-6">
                {backendSkills.map((sk) => (
                  <SkillBar key={sk.id} name={sk.name} level={sk.level} />
                ))}
              </div>
            </div>

            {/* Tools & DevOps group */}
            <div className="skills-category-wrapper border border-border-subtle p-6 bg-[#030303]">
              <h3 className="font-syne text-[18px] font-bold text-white uppercase tracking-wider mb-6 border-b border-border-subtle pb-2 select-none">
                Tools & DevOps
              </h3>
              <div className="skills-grid-inner grid grid-cols-1 gap-6">
                {devopsSkills.map((sk) => (
                  <SkillBar key={sk.id} name={sk.name} level={sk.level} />
                ))}
              </div>
            </div>

          </div>

          {/* Pure CSS Skills Orbit Ring */}
          <div className="flex flex-col items-center justify-center lg:sticky lg:top-32 py-10">
            <span className="font-mono text-[10px] text-text-muted uppercase tracking-[0.25em] mb-12 select-none">
              ● interactive orbit system
            </span>
            
            {/* Orbit Circle */}
            <ScrollReveal direction="none">
              <div className="orbit-container select-none">
                <span className="font-syne font-black text-sm text-white tracking-widest uppercase select-none">
                  KTM-GLOBAL
                </span>

                {orbitItems.map((orb, index) => (
                  <div
                    key={index}
                    className="orbit-child select-none"
                    style={{
                      '--angle-offset': orb.offset,
                    } as React.CSSProperties}
                  >
                    <span className="font-mono text-[9px] uppercase font-bold text-center">
                      {orb.label}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

        </div>

      </div>

      {/* Local Container Query and Layer Styles */}
      <style jsx global>{`
        /* Setup local container types */
        .skills-category-wrapper {
          container-type: inline-size;
        }

        /* Container Query: responsive 2-column alignment if card width exceeds 480px */
        @container (min-width: 480px) {
          .skills-grid-inner {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 1.5rem;
          }
        }
      `}</style>

    </section>
  );
}
