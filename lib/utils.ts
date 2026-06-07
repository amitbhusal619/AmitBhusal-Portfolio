import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * lib/utils.ts
 * Purpose: General project utility helpers, formatting functions, and animation variants.
 */

/**
 * cn
 * Utility to merge Tailwind classes using clsx and tailwind-merge.
 * @param inputs - Class lists or conditions.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Framer Motion transition variants for consistent stagger and fade entry points.
 */
export const animationVariants = {
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } }
  },
  fadeUp: {
    hidden: { opacity: 0, y: 25 },
    visible: (customDelay: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: customDelay,
        ease: [0.16, 1, 0.3, 1] // Custom springy cubic bezier
      }
    })
  },
  staggerContainer: {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1
      }
    }
  },
  cardHover: {
    rest: { y: 0, scale: 1 },
    hover: {
      y: -6,
      scale: 1.01,
      transition: { duration: 0.3, ease: [0.25, 1, 0.5, 1] }
    }
  }
};
