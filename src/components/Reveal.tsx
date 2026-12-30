
import {
  motion,
  useReducedMotion,
} from "framer-motion";

import type { ReactNode } from "react";

type RevealDirection =
  | "up"
  | "down"
  | "left"
  | "right"
  | "none";

interface RevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  distance?: number;
  once?: boolean;
  className?: string;
}

// Calculate the initial animation position
function getInitialPosition(
  direction: RevealDirection,
  distance: number
) {
  switch (direction) {
    case "up":
      return { x: 0, y: distance };

    case "down":
      return { x: 0, y: -distance };

    case "left":
      return { x: distance, y: 0 };

    case "right":
      return { x: -distance, y: 0 };

    default:
      return { x: 0, y: 0 };
  }
}

export function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.5,
  distance = 20,
  once = true,
  className = "",
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  const initialPosition = getInitialPosition(
    direction,
    distance
  );

  // Avoid hiding or animating content when
  // reduced motion is preferred
  if (shouldReduceMotion) {
    return (
      <div className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        ...initialPosition,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{
        once,
        amount: "some",
      }}
      transition={{
        duration,
        delay,
        ease: "easeOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
