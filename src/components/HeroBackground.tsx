
import { motion, useReducedMotion } from "framer-motion";

// Decorative background for the hero section
export function HeroBackground() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.06] dark:opacity-[0.08]"
        style={{
          backgroundImage: `
            linear-gradient(var(--muted) 1px, transparent 1px),
            linear-gradient(90deg, var(--muted) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
          maskImage:
            "radial-gradient(ellipse at center, black 20%, transparent 80%)",
        }}
      />

      {/* Primary blue gradient glow */}
      <motion.div
        initial={false}
        animate={
          shouldReduceMotion
            ? { x: 0, y: 0 }
            : {
                x: [0, 30, 0],
                y: [0, -20, 0],
              }
        }
        transition={{
          duration: 12,
          repeat: shouldReduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/15 blur-[100px] md:h-[500px] md:w-[500px]"
      />

      {/* Secondary gradient glow */}
      <motion.div
        initial={false}
        animate={
          shouldReduceMotion
            ? { x: 0, y: 0 }
            : {
                x: [0, -25, 0],
                y: [0, 20, 0],
              }
        }
        transition={{
          duration: 16,
          repeat: shouldReduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-indigo-500/10 blur-[100px] md:h-96 md:w-96"
      />

      {/* Bottom fade into the next section */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />

    </div>
  );
}
