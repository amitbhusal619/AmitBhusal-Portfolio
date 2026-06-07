import React from 'react';
import type { Metadata } from 'next';
import Projects from '../../components/sections/Projects';

/**
 * app/projects/page.tsx
 * Purpose: Projects route page.
 * Includes dynamic metadata definitions for indexing and exports the Projects layout section.
 */

export const metadata: Metadata = {
  title: 'Projects | Amit Bhusal - Full Stack Developer',
  description: 'Browse through selected works and full-stack projects designed by Amit Bhusal. Includes 3D mesh sandbox applications, e-commerce NEXUS portals, and secure API vaults.',
};

export default function ProjectsPage(): React.JSX.Element {
  return <Projects />;
}
