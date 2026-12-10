import type { Variants } from 'motion/react';

/** Smooth ease-out used everywhere (matches --ease in CSS). */
export const EASE = [0.22, 1, 0.36, 1] as const;

export const DUR = { fast: 0.35, base: 0.45, slow: 0.5 } as const;

/** Scroll-reveal viewport settings: animate once, slightly before fully in view. */
export const VIEWPORT = { once: true, margin: '-60px' } as const;

/**
 * Hero: 4 children, staggered 0.1s, each 0.3s.
 * Last child starts at 0.3s and ends at ~0.6s total.
 */
export const heroParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

export const heroChild: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE } },
};

/** Generic reveal for text blocks and cards. */
export const reveal: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: DUR.base, ease: EASE } },
};

/** Grid parent: small stagger; with ≤4 items no child waits more than ~0.2s. */
export const revealGroup: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
