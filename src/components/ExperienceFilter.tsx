
import { motion, useReducedMotion } from "framer-motion";

import {
  Layers,
  BriefcaseBusiness,
  HeartHandshake,
  Users,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import { experienceCategories } from "../data/experience";

import type {
  ExperienceEntry,
  ExperienceFilter as ExperienceFilterType,
} from "../data/experience";

interface ExperienceFilterProps {
  activeFilter: ExperienceFilterType;
  onFilterChange: (filter: ExperienceFilterType) => void;
  experiences: ExperienceEntry[];
}

// Category icon mapping
const categoryIcons: Record<
  ExperienceFilterType,
  LucideIcon
> = {
  all: Layers,
  work: BriefcaseBusiness,
  volunteer: HeartHandshake,
  clubs: Users,
};

export function ExperienceFilter({
  activeFilter,
  onFilterChange,
  experiences,
}: ExperienceFilterProps) {
  const shouldReduceMotion = useReducedMotion();

  // Calculate the number of experiences in each category
  function getCategoryCount(
    category: ExperienceFilterType
  ) {
    if (category === "all") {
      return experiences.length;
    }

    return experiences.filter(
      (experience) => experience.category === category
    ).length;
  }

  const visibleCount = getCategoryCount(activeFilter);

  return (
    <div className="mb-10">

      {/* Experience category filters */}
      <div
        role="group"
        aria-label="Filter experiences by category"
        className="flex flex-wrap items-center gap-2 sm:gap-3"
      >
        {experienceCategories.map((category) => {
          const isActive =
            activeFilter === category.id;

          const Icon = categoryIcons[category.id];

          const count = getCategoryCount(category.id);

          return (
            <motion.button
              key={category.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onFilterChange(category.id)}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : { y: -2 }
              }
              whileTap={
                shouldReduceMotion
                  ? undefined
                  : { scale: 0.97 }
              }
              transition={{
                duration: shouldReduceMotion ? 0 : 0.2,
              }}
              className={`relative isolate inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-xl border px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                isActive
                  ? "border-accent text-white dark:text-background"
                  : "border-border bg-surface text-muted hover:border-accent/50 hover:text-accent"
              }`}
            >

              {/* Animated active background */}
              {isActive && (
                <motion.span
                  layoutId="experience-filter-active"
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 rounded-xl bg-accent"
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : {
                          type: "spring",
                          stiffness: 400,
                          damping: 35,
                        }
                  }
                />
              )}

              {/* Category icon */}
              <Icon
                size={17}
                strokeWidth={1.8}
                aria-hidden="true"
              />

              {/* Category label */}
              <span>{category.label}</span>

              {/* Dynamic experience count */}
              <span
                className={`rounded-full px-2 py-0.5 font-mono text-xs ${
                  isActive
                    ? "bg-white/20 dark:bg-black/10"
                    : "bg-background text-muted"
                }`}
              >
                {count}
              </span>

            </motion.button>
          );
        })}
      </div>

      {/* Accessible results counter */}
      <p
        aria-live="polite"
        aria-atomic="true"
        className="mt-5 text-sm text-muted"
      >
        Showing{" "}
        <span className="font-semibold text-foreground">
          {visibleCount}
        </span>{" "}
        of {experiences.length} experiences
      </p>

    </div>
  );
}
