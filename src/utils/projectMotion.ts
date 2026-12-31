
import type {
  Transition,
  Variants,
} from "framer-motion";

// ==================================================
// Animation timing
// ==================================================

export const projectMotionTiming = {
  fast: 0.15,
  normal: 0.25,
  slow: 0.4,
} as const;

// ==================================================
// Standard transitions
// ==================================================

export const projectTransitions = {
  fast: {
    duration: projectMotionTiming.fast,
    ease: "easeOut",
  },

  normal: {
    duration: projectMotionTiming.normal,
    ease: "easeOut",
  },

  slow: {
    duration: projectMotionTiming.slow,
    ease: "easeOut",
  },

  spring: {
    type: "spring",
    stiffness: 400,
    damping: 35,
  },

  reduced: {
    duration: 0,
  },
} satisfies Record<string, Transition>;

// ==================================================
// Project gallery animation
// ==================================================

export const projectGridVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 12,
  },

  visible: {
    opacity: 1,
    y: 0,
  },

  exit: {
    opacity: 0,
    y: -8,
  },
};

// ==================================================
// Modal animation
// ==================================================

export const projectModalVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 12,
    scale: 0.99,
  },

  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
};

// ==================================================
// Reduced-motion animation
// ==================================================

export const reducedMotionVariants: Variants = {
  hidden: {
    opacity: 1,
  },

  visible: {
    opacity: 1,
  },

  exit: {
    opacity: 1,
  },
};
