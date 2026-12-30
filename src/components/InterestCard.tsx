
import { motion, useReducedMotion } from "framer-motion";

import {
  Code2,
  Cloud,
  ChartNoAxesCombined,
  ShieldCheck,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import type {
  InterestIcon,
  TechnicalInterest,
} from "../data/about";

interface InterestCardProps {
  interest: TechnicalInterest;
}

// Maps data identifiers to their corresponding icons
const iconMap: Record<InterestIcon, LucideIcon> = {
  code: Code2,
  cloud: Cloud,
  chart: ChartNoAxesCombined,
  shield: ShieldCheck,
};

export function InterestCard({
  interest,
}: InterestCardProps) {
  const shouldReduceMotion = useReducedMotion();

  const Icon = iconMap[interest.icon];

  return (
    <motion.article
      whileHover={
        shouldReduceMotion ? undefined : { y: -5 }
      }
      transition={{
        duration: shouldReduceMotion ? 0 : 0.2,
        ease: "easeOut",
      }}
      className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-5 transition-colors duration-300 hover:border-accent/50 sm:p-6"
    >
      {/* Technical interest icon */}
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent/20">
        <Icon
          size={24}
          strokeWidth={1.8}
          aria-hidden="true"
        />
      </div>

      {/* Interest title */}
      <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
        {interest.title}
      </h3>

      {/* Interest description */}
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {interest.description}
      </p>
    </motion.article>
  );
}
