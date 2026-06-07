'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import TiltCard from '../ui/TiltCard';
import GlitchText from '../ui/GlitchText';
import ScrollReveal from '../ui/ScrollReveal';
import { projects } from '../../lib/data';

/**
 * components/sections/Projects.tsx
 * Purpose: Portfolio project showcase with filter categories, masonry grid, and 3D tilts.
 * All project links open in a new tab via target="_blank" and rel="noopener noreferrer".
 *
 * ── SUPABASE PLACEHOLDER ──────────────────────────────────
 * TODO: Fetch projects dynamically:
 * const { data: projects } = await supabase
 *   .from('projects')
 *   .select('*')
 *   .order('featured', { ascending: false })
 * ─────────────────────────────────────────────────────────
 */

type FilterType = 'all' | 'frontend' | 'backend' | 'fullstack';

const filterButtons: { key: FilterType; label: string }[] = [
  { key: 'all', label: 'All Projects' },
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend', label: 'Backend' },
  { key: 'fullstack', label: 'Full Stack' },
];

export default function Projects(): React.JSX.Element {
  const [filter, setFilter] = useState<FilterType>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Filter projects client-side based on selected category
  const filteredProjects = projects.filter((p) =>
    filter === 'all' ? true : p.category === filter
  );

  const featuredProject = projects.find((p) => p.featured);
  // In 'all' view: show non-featured in grid. In filtered view: show all matching
  const gridProjects =
    filter === 'all'
      ? filteredProjects.filter((p) => !p.featured)
      : filteredProjects;

  return (
    <section className="min-h-screen w-full bg-black py-32 px-6 flex flex-col items-center justify-start relative">
      <div className="max-w-7xl mx-auto w-full relative z-10">

        {/* ── Section Header ──────────────────────────────── */}
        <ScrollReveal direction="up" delay={0}>
          <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <span className="font-mono text-xs text-text-muted uppercase tracking-[0.2em] mb-4 block">
                {"// SELECTED WORKS"}
              </span>
              <h2 className="font-syne text-[36px] md:text-[52px] font-black text-white leading-tight">
                <GlitchText text="Real Projects" />
              </h2>
              <p className="font-sans text-sm text-text-secondary mt-3 max-w-md font-light">
                Open-source projects with live demos — click Live or Code to explore.
              </p>
            </div>

            {/* Filter Pill Bar */}
            <div className="flex flex-wrap gap-2">
              {filterButtons.map((btn) => {
                const isActive = filter === btn.key;
                return (
                  <button
                    key={btn.key}
                    onClick={() => setFilter(btn.key)}
                    className={`font-mono text-[10px] uppercase tracking-widest px-5 py-2.5 border transition-all duration-300 rounded-none ${
                      isActive
                        ? 'bg-white text-black border-white'
                        : 'bg-transparent text-text-secondary border-border-subtle hover:border-text-secondary hover:text-white'
                    }`}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* ── Featured Project (full-width) ──────────────── */}
        <AnimatePresence mode="wait">
          {featuredProject && filter === 'all' && (
            <motion.div
              key="featured"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="mb-12"
            >
              <div
                className="group relative border border-border-subtle bg-bg-card overflow-hidden rounded-xl"
                onMouseEnter={() => setHoveredId('featured')}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">

                  {/* Image */}
                  <div className="relative aspect-[16/10] lg:aspect-auto lg:h-full min-h-[280px] overflow-hidden">
                    <Image
                      src={featuredProject.imageUrl}
                      alt={featuredProject.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out scale-[1.02] group-hover:scale-100"
                    />
                    {/* Gradient overlay on image */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-bg-card opacity-0 lg:opacity-60 pointer-events-none" />
                    {/* Featured badge */}
                    <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/80 backdrop-blur-sm border border-white/10 px-3 py-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                      <span className="font-mono text-[9px] text-white uppercase tracking-widest">
                        Featured Project
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex flex-col justify-center p-8 lg:p-12">
                    <span className="font-mono text-[10px] text-text-muted uppercase tracking-[0.25em] mb-3">
                      {featuredProject.category} {"//"}  Full Stack
                    </span>
                    <h3 className="font-syne text-2xl md:text-3xl font-bold text-white mb-4 leading-tight">
                      {featuredProject.title}
                    </h3>
                    <p className="font-sans text-sm text-text-secondary leading-relaxed mb-6 font-light">
                      {featuredProject.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {featuredProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[9px] uppercase tracking-wider text-text-secondary bg-black border border-border-subtle px-2.5 py-1"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex items-center gap-4">
                      <a
                        href={featuredProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn inline-flex items-center gap-2 bg-white text-black font-mono text-[11px] uppercase tracking-widest px-6 py-3 hover:bg-white/90 transition-all duration-200"
                      >
                        <ExternalLink size={13} />
                        Live Demo
                        <ArrowUpRight
                          size={13}
                          className="opacity-0 group-hover/btn:opacity-100 -ml-1 transition-opacity duration-200"
                        />
                      </a>
                      <a
                        href={featuredProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn inline-flex items-center gap-2 border border-border-subtle text-white font-mono text-[11px] uppercase tracking-widest px-6 py-3 hover:border-white hover:bg-white/5 transition-all duration-200"
                      >
                        <Github size={13} />
                        Source Code
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Masonry Grid ────────────────────────────────── */}
        <div className="masonry-grid">
          <AnimatePresence mode="popLayout">
            {gridProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -10 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="masonry-item"
              >
                <TiltCard className="overflow-hidden h-full flex flex-col group/card">

                  {/* Project Image */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden shrink-0">
                    <Image
                      src={project.imageUrl}
                      alt={project.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover grayscale group-hover/card:grayscale-0 transition-all duration-700 ease-in-out scale-[1.03] group-hover/card:scale-100"
                    />
                    {/* Category badge */}
                    <div className="absolute top-3 left-3 font-mono text-[8px] uppercase tracking-widest bg-black/70 backdrop-blur-sm text-text-secondary border border-border-subtle px-2 py-1">
                      {project.category}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-col flex-grow p-5">
                    <h4 className="font-syne text-[16px] font-bold text-white mb-2 leading-snug">
                      {project.title}
                    </h4>
                    <p className="font-sans text-[12px] text-text-secondary leading-relaxed mb-4 font-light flex-grow line-clamp-3">
                      {project.description}
                    </p>

                    {/* Tech Pills */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[8px] uppercase tracking-wider text-text-muted bg-[#080808] border border-border-subtle px-2 py-0.5"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 4 && (
                        <span className="font-mono text-[8px] text-text-muted px-2 py-0.5">
                          +{project.techStack.length - 4} more
                        </span>
                      )}
                    </div>

                    {/* Action Links */}
                    <div className="flex items-center gap-3 border-t border-border-subtle pt-4 mt-auto">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 group/live inline-flex items-center justify-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-black bg-white py-2.5 px-3 hover:bg-white/90 transition-all duration-200"
                        title={`Visit ${project.title} live demo`}
                      >
                        <ExternalLink size={11} />
                        Live
                        <ArrowUpRight
                          size={11}
                          className="opacity-0 group-hover/live:opacity-100 -ml-0.5 transition-opacity duration-200"
                        />
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 group/code inline-flex items-center justify-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-white border border-border-subtle py-2.5 px-3 hover:border-white hover:bg-white/5 transition-all duration-200"
                        title={`View ${project.title} source code on GitHub`}
                      >
                        <Github size={11} />
                        Code
                      </a>
                    </div>
                  </div>

                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty state when filter has no results */}
        {gridProjects.length === 0 && filter !== 'all' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24"
          >
            <span className="font-mono text-text-muted text-sm uppercase tracking-widest">
              No {filter} projects yet — check back soon.
            </span>
          </motion.div>
        )}

      </div>

      {/* Masonry CSS */}
      <style jsx global>{`
        .masonry-grid {
          columns: 1;
          column-gap: 1.5rem;
        }
        @media (min-width: 640px) {
          .masonry-grid { columns: 2; }
        }
        @media (min-width: 1024px) {
          .masonry-grid { columns: 3; }
        }
        .masonry-item {
          break-inside: avoid;
          margin-bottom: 1.5rem;
          display: inline-block;
          width: 100%;
        }
      `}</style>
    </section>
  );
}
