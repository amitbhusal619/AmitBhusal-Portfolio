'use client';

import React from 'react';
import Link from 'next/link';
import { Github, Linkedin, Mail } from 'lucide-react';

/**
 * components/layout/Footer.tsx
 * Purpose: Editorial typographic footer layout.
 * Combines pure CSS marquees, huge watermark titles, skewing list menus, and credit rows.
 */

export default function Footer(): React.JSX.Element {
  const marqueeText = "AVAILABLE FOR WORK · AMIT BHUSAL · FULL STACK DEV · LET'S CONNECT · ";
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#000000] border-t border-border-subtle relative overflow-hidden select-none z-10">
      
      {/* 1. Giant Marquee Text Row */}
      <div className="w-full py-8 border-b border-border-subtle overflow-hidden flex whitespace-nowrap bg-black">
        <div className="marquee-content flex">
          {/* Duplicate to enable seamless circular scrolling */}
          <span className="font-syne text-[72px] md:text-[80px] font-black text-stroke-outlined uppercase tracking-wider leading-none">
            {marqueeText} {marqueeText}
          </span>
          <span className="font-syne text-[72px] md:text-[80px] font-black text-stroke-outlined uppercase tracking-wider leading-none" aria-hidden="true">
            {marqueeText} {marqueeText}
          </span>
        </div>
      </div>

      {/* 2. Middle Row: Watermark Logo vs Nav Links */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Column: Huge AB Logo & Copyright */}
        <div className="flex flex-col justify-center">
          <h2 className="font-syne text-[140px] md:text-[200px] font-bold text-[#151515] leading-none select-none tracking-tighter">
            AB
          </h2>
          <p className="font-mono text-xs text-text-muted mt-2 uppercase tracking-widest">
            © {currentYear} Amit Bhusal. All Rights Reserved.
          </p>
        </div>

        {/* Right Column: Stacked Nav Links */}
        <div className="flex justify-start md:justify-end">
          <nav className="flex flex-col gap-4">
            <span className="font-mono text-xs text-text-muted uppercase tracking-widest mb-2 border-b border-border-subtle pb-1 select-none">
              Navigation
            </span>
            <ul className="flex flex-col gap-3">
              {[
                { name: 'About', href: '/about' },
                { name: 'Skills', href: '/skills' },
                { name: 'Projects', href: '/projects' },
                { name: 'Contact', href: '/contact' }
              ].map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    className="font-syne text-3xl font-semibold text-text-secondary hover:text-white inline-block transition-transform duration-300 transform origin-left hover:skew-x-[-10deg] hover:translate-x-2 select-none"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

      </div>

      {/* 3. Bottom Row: Credits & Social Icons */}
      <div className="border-t border-border-subtle bg-black">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-text-secondary">
          
          {/* Left credit */}
          <div className="order-2 md:order-1 flex items-center gap-1 select-none">
            <span>Built with Next.js +</span>
            <span className="text-red-500 animate-pulse">❤️</span>
            <span>in Butwal, Nepal</span>
          </div>

          {/* Center Version */}
          <div className="order-1 md:order-2 text-text-muted border border-border-subtle px-2 py-0.5 rounded select-none">
            v1.0.0
          </div>

          {/* Right Socials */}
          <div className="order-3 flex items-center gap-6">
            <a 
              href="https://github.com/amitbhusal619" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-text-secondary hover:text-white hover:scale-110 transition-all duration-300"
              aria-label="GitHub Profile"
            >
              <Github size={18} />
            </a>
            <a 
              href="https://linkedin.com/in/amitbhusal" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-text-secondary hover:text-white hover:scale-110 transition-all duration-300"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={18} />
            </a>
            <a 
              href="mailto:amitbhusal619@gmail.com"
              className="text-text-secondary hover:text-white hover:scale-110 transition-all duration-300"
              aria-label="Send Email"
            >
              <Mail size={18} />
            </a>
          </div>

        </div>
      </div>

    </footer>
  );
}
