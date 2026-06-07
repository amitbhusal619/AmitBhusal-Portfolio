'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

/**
 * components/layout/Navbar.tsx
 * Purpose: Glassmorphic navigation menu with responsive hamburger overlay.
 * Uses Framer Motion spring layouts for staggered entries and active indicators.
 */

const navLinks = [
  { name: 'About', href: '/about' },
  { name: 'Skills', href: '/skills' },
  { name: 'Projects', href: '/projects' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar(): React.JSX.Element {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Track scrolling to modify header border opacity
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile navigation on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const logoVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      transition: { type: 'spring', stiffness: 200, delay: 0.1 } 
    }
  };

  const navContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      }
    }
  };

  const navItemVariants = {
    hidden: { opacity: 0, y: -15 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: 'spring', stiffness: 150 } 
    }
  };

  // Full screen clip-path circle expansion for mobile menu
  const mobileMenuVariants = {
    closed: {
      clipPath: 'circle(0px at calc(100% - 40px) 40px)',
      transition: {
        type: 'spring',
        stiffness: 350,
        damping: 35,
      }
    },
    open: {
      clipPath: 'circle(1500px at calc(100% - 40px) 40px)',
      transition: {
        type: 'spring',
        stiffness: 70,
        damping: 18,
        restDelta: 2
      }
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-[100] border-b border-border-subtle bg-bg-glass backdrop-blur-[20px] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo Left */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={logoVariants}
        >
          <Link href="/" className="font-mono text-xl font-bold tracking-tight text-white flex items-center justify-center border border-white px-2.5 py-1 select-none hover:bg-white hover:text-black transition-colors duration-300">
            AB
          </Link>
        </motion.div>

        {/* Desktop Nav Links Right */}
        <nav className="hidden md:flex items-center gap-10">
          <motion.ul 
            className="flex items-center gap-8"
            initial="hidden"
            animate="visible"
            variants={navContainerVariants}
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <motion.li key={link.href} variants={navItemVariants}>
                  <Link 
                    href={link.href}
                    className={`relative font-sans text-sm font-medium tracking-wide uppercase select-none transition-all duration-300 hover:text-white hover:tracking-widest ${
                      isActive ? 'text-white' : 'text-text-secondary'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.span 
                        layoutId="underline"
                        className="absolute left-0 right-0 bottom-[-6px] h-[1px] bg-white"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                  </Link>
                </motion.li>
              );
            })}
          </motion.ul>
        </nav>

        {/* Mobile Hamburger Toggle */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white hover:text-text-secondary focus:outline-none z-50 p-2"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 w-full h-screen bg-black z-40 flex flex-col justify-center items-center md:hidden"
            initial="closed"
            animate="open"
            exit="closed"
            variants={mobileMenuVariants}
          >
            <nav className="flex flex-col items-center">
              <ul className="flex flex-col items-center gap-8">
                {navLinks.map((link, idx) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.li 
                      key={link.href}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + idx * 0.05 }}
                    >
                      <Link 
                        href={link.href}
                        className={`text-2xl font-syne font-bold uppercase tracking-wider transition-all duration-300 ${
                          isActive ? 'text-white underline underline-offset-8 decoration-1' : 'text-text-secondary hover:text-white'
                        }`}
                      >
                        {link.name}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}
