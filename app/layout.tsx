import React from 'react';
import type { Metadata } from 'next';
import { Syne, DM_Sans, JetBrains_Mono } from 'next/font/google';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import NoiseOverlay from '../components/ui/NoiseOverlay';
import CursorGlow from '../components/ui/CursorGlow';
import PageTransitionWrapper from '../components/ui/PageTransitionWrapper';
import './globals.css';

/**
 * app/layout.tsx
 * Purpose: Main Root Layout.
 * Configures typography mappings, initializes glass navbar / magazine footer, and sets absolute visual overlays.
 */

// Headings: Geometric, ultra-modern
const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['400', '500', '700', '800'],
  display: 'swap',
});

// Body text: Clean and highly readable
const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['300', '400', '500', '700'],
  display: 'swap',
});

// Badges, tags, and code blocks
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  weight: ['400', '500', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Amit Bhusal | Full Stack Developer',
  description: 'Portfolio of Amit Bhusal. Full Stack Developer specializing in Next.js 14, React Three Fiber, database pipelines, and interactive CSS layouts.',
  metadataBase: new URL('https://amitbhusal.dev'),
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps): React.JSX.Element {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable} h-full bg-black scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans text-text-primary bg-bg-primary antialiased relative">
        
        {/* Full-screen SVG grain texture overlay */}
        <NoiseOverlay />
        
        {/* Cursor tracking radial glow */}
        <CursorGlow />

        {/* Global Navigation Header */}
        <Navbar />

        {/* Dynamic transition wrap for main content */}
        <PageTransitionWrapper>
          <div className="flex-grow pt-20 flex flex-col">
            {children}
          </div>
        </PageTransitionWrapper>

        {/* Typographic Magazine Footer */}
        <Footer />

      </body>
    </html>
  );
}
