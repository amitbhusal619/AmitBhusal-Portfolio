import React from 'react';
import type { Metadata } from 'next';
import Skills from '../../components/sections/Skills';

/**
 * app/skills/page.tsx
 * Purpose: Skills route page.
 * Includes dynamic metadata definitions for indexing and exports the Skills layout section.
 */

export const metadata: Metadata = {
  title: 'Skills | Amit Bhusal - Full Stack Developer',
  description: 'View the technical arsenal and skill proficiency layout of Amit Bhusal. Front-end React frameworks, Three.js modules, Node APIs, and Supabase database models.',
};

export default function SkillsPage(): React.JSX.Element {
  return <Skills />;
}
