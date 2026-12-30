
import {
  motion,
  useReducedMotion,
} from "framer-motion";

import type { Variants } from "framer-motion";
import type { ReactNode } from "react";

interface StaggerContainerProps {
  children: ReactNode;
  staggerDelay?: number;
  initialDelay?: number;
  once?: boolean;
  className?: string;
}

export function StaggerContainer({
  children,
  staggerDelay = 0.12,
  initialDelay = 0,
  once = true,
  className = "",
}: StaggerContainerProps) {
  const shouldReduceMotion = useReducedMotion();

  // Control the animation timing of child components
  const containerVariants: Variants = {
    hidden: {},

    visible: {
      transition: {
        staggerChildren: shouldReduceMotion
          ? 0
          : staggerDelay,

        delayChildren: shouldReduceMotion
          ? 0
          : initialDelay,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial={
        shouldReduceMotion ? false : "hidden"
      }
      animate={
        shouldReduceMotion ? "visible" : undefined
      }
      whileInView="visible"
      viewport={{
        once,
        amount: "some",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
