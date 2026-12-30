
import {
  motion,
  useReducedMotion,
} from "framer-motion";

import type { Variants } from "framer-motion";
import type { ReactNode } from "react";

interface StaggerItemProps {
  children: ReactNode;
  distance?: number;
  duration?: number;
  className?: string;
}

export function StaggerItem({
  children,
  distance = 20,
  duration = 0.5,
  className = "",
}: StaggerItemProps) {
  const shouldReduceMotion = useReducedMotion();

  // Define the individual child animation
  const itemVariants: Variants = {
    hidden: {
      opacity: shouldReduceMotion ? 1 : 0,
      y: shouldReduceMotion ? 0 : distance,
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: shouldReduceMotion
          ? 0
          : duration,

        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div
      variants={itemVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
}
