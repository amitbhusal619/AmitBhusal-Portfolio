import React from 'react';
import type { Metadata } from 'next';
import About from '../../components/sections/About';

/**
 * app/about/page.tsx
 * Purpose: About route page.
 * Includes dynamic metadata definitions for indexing and exports the About layout section.
 */

export const metadata: Metadata = {
  title: 'About | Amit Bhusal - Full Stack Developer',
  description: 'Explore the professional timeline, engineering history, and stats of Amit Bhusal, a full-stack developer crafting high-performance web applications in Kathmandu.',
};

export default function AboutPage(): React.JSX.Element {
  return <About />;
}
