import React from 'react';
import type { Metadata } from 'next';
import Hero from '../components/sections/Hero';

/**
 * app/page.tsx
 * Purpose: Portfolio Home / Landing Page.
 * Renders the unforgettable Hero section containing WebGL particles and split grids.
 */

export const metadata: Metadata = {
  title: 'Amit Bhusal | Full Stack Developer & Digital Architect',
  description: 'Welcome to the portfolio website of Amit Bhusal, a professional Full Stack Developer turning complex algorithms and design systems into modern scalable solutions.',
};

export default function Home(): React.JSX.Element {
  return (
    <main className="flex-grow w-full relative">
      <Hero />
    </main>
  );
}
