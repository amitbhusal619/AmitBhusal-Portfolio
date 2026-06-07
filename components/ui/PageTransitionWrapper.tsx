'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';

/**
 * components/ui/PageTransitionWrapper.tsx
 * Purpose: Route navigation wrapper utilizing Framer Motion's AnimatePresence.
 * Re-animates layouts whenever pathname variables transition.
 */

interface PageTransitionWrapperProps {
  children: React.ReactNode;
}

export default function PageTransitionWrapper({ 
  children 
}: PageTransitionWrapperProps): React.JSX.Element {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        transition={{ 
          duration: 0.45, 
          ease: [0.16, 1, 0.3, 1] // Custom springy cubic-bezier
        }}
        className="flex-grow w-full flex flex-col"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
