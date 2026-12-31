
import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  Layers,
  Cloud,
  ChartNoAxesCombined,
  Globe,
  Smartphone,
  ShieldCheck,
  Headset,
  Monitor,
  Gamepad2,
  X,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import { projectCategories } from "../data/projects";

import { useCanHover } from "../hooks/useCanHover";

import {
  getProjectCategoryCounts,
} from "../utils/projectFilters";

import {
  projectTransitions,
} from "../utils/projectMotion";

import type {
  Project,
  ProjectFilter as ProjectFilterType,
} from "../types/project";

// ==================================================
// Category icons
// ==================================================

const categoryIcons: Record<
  ProjectFilterType,
  LucideIcon
> = {
  all: Layers,
  "cloud-systems": Cloud,
  "data-fintech": ChartNoAxesCombined,
  web: Globe,
  mobile: Smartphone,
  "qa-testing": ShieldCheck,
  "virtual-reality": Headset,
  desktop: Monitor,
  "game-development": Gamepad2,
};

// ==================================================
// Component properties
// ==================================================

interface ProjectFilterProps {
  activeFilter: ProjectFilterType;
  onFilterChange: (
    filter: ProjectFilterType,
  ) => void;
  projects: Project[];
}

// ==================================================
// Project category filter
// ==================================================

export function ProjectFilter({
  activeFilter,
  onFilterChange,
  projects,
}: ProjectFilterProps) {
  const shouldReduceMotion = useReducedMotion();

  const canHover = useCanHover();

  const enableHoverMotion =
    canHover && !shouldReduceMotion;

  const categoryCounts =
    getProjectCategoryCounts(projects);

  return (
    <div className="mb-8">
      {/* Filter heading */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted">
          Filter by Category
        </p>

        {activeFilter !== "all" && (
          <button
            type="button"
            onClick={() => onFilterChange("all")}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-accent transition-colors hover:text-accent-hover"
          >
            <X
              size={14}
              aria-hidden="true"
            />

            Clear filter
          </button>
        )}
      </div>

      {/* Category buttons */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2 sm:gap-3"
      >
        {projectCategories.map((category) => {
          const Icon = categoryIcons[category.id];

          const isActive =
            activeFilter === category.id;

          const count =
            categoryCounts[category.id];

          return (
            <motion.button
              key={category.id}
              type="button"
              aria-pressed={isActive}
              onClick={() =>
                onFilterChange(category.id)
              }
              whileHover={
                enableHoverMotion
                  ? { y: -2 }
                  : undefined
              }
              whileTap={
                shouldReduceMotion
                  ? undefined
                  : { scale: 0.97 }
              }
              transition={
                shouldReduceMotion
                  ? projectTransitions.reduced
                  : projectTransitions.fast
              }
              className={`relative isolate inline-flex min-h-11 items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors sm:px-4 sm:text-sm ${
                isActive
                  ? "border-accent text-white dark:text-background"
                  : "border-border bg-background text-muted hover:border-accent/40 hover:text-accent"
              }`}
            >
              {/* Animated active indicator */}
              {isActive && (
                <motion.span
                  layoutId="project-filter-active"
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 rounded-xl bg-accent"
                  transition={
                    shouldReduceMotion
                      ? projectTransitions.reduced
                      : projectTransitions.spring
                  }
                />
              )}

              {/* Category icon */}
              <Icon
                size={16}
                className="shrink-0"
                aria-hidden="true"
              />

              {/* Category label */}
              <span>{category.label}</span>

              {/* Dynamic project count */}
              <span
                className={`rounded-md px-1.5 py-0.5 font-mono text-xs ${
                  isActive
                    ? "bg-black/10"
                    : "bg-surface text-muted"
                }`}
              >
                {count}

                <span className="sr-only">
                  {" "}projects
                </span>
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
