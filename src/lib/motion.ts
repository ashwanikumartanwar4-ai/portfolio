import type { Variants, Transition } from "framer-motion";

// ============================================================
// EASING & TIMING — Apple / Linear inspired
// ============================================================
export const easeOut = [0.22, 1, 0.36, 1] as const;
export const easeInOut = [0.65, 0, 0.35, 1] as const;

export const timing = {
  text: 0.55,
  card: 0.45,
  hover: 0.25,
} as const;

export const stagger = {
  fast: 0.06,
  base: 0.09,
  slow: 0.12,
} as const;

// ============================================================
// VIEWPORT — consistent scroll trigger
// ============================================================
export const viewportOnce = { once: true, margin: "-80px" } as const;

// ============================================================
// CORE VARIANTS — fade + slide up
// ============================================================
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: timing.text, ease: easeOut },
  },
};

export const fadeUpSmall: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: timing.text, ease: easeOut },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: timing.text, ease: easeOut } },
};

// Stagger container — used to orchestrate children fadeUp
export const staggerContainer = (delayChildren = 0.05, staggerChildren = stagger.base): Variants => ({
  hidden: {},
  show: {
    transition: {
      delayChildren,
      staggerChildren,
    },
  },
});

// Card variant — slightly faster than text
export const cardFadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: timing.card, ease: easeOut },
  },
};

// ============================================================
// HOVER / TAP — for interactive elements
// ============================================================
export const hoverCard = {
  y: -5,
  scale: 1.02,
  transition: { duration: timing.hover, ease: easeOut } as Transition,
};

export const hoverButton = {
  scale: 1.03,
  transition: { duration: timing.hover, ease: easeOut } as Transition,
};

export const tapButton = {
  scale: 0.97,
  transition: { duration: 0.15, ease: easeOut } as Transition,
};

// Image hover (e.g. project tiles)
export const hoverImage = {
  scale: 1.05,
  transition: { duration: 0.6, ease: easeOut } as Transition,
};
