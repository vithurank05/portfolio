
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  FolderSearch,
  RotateCcw,
} from "lucide-react";

import { ProjectCard } from "./ProjectCard";

import {
  getProjectCategoryLabel,
} from "../utils/projectFilters";

import {
  projectGridVariants,
  projectTransitions,
  reducedMotionVariants,
} from "../utils/projectMotion";

import type {
  EnrichedProject,
} from "../types/github";

import type {
  ProjectFilter,
} from "../types/project";

// ==================================================
// Component properties
// ==================================================

interface ProjectGridProps {
  projects: EnrichedProject[];
  totalProjects?: number;
  activeFilter?: ProjectFilter;
  isLoading?: boolean;
  onViewDetails?: (
    project: EnrichedProject,
  ) => void;
  onResetFilter?: () => void;
}

// ==================================================
// Project grid
// ==================================================

export function ProjectGrid({
  projects,
  totalProjects = projects.length,
  activeFilter = "all",
  isLoading = false,
  onViewDetails,
  onResetFilter,
}: ProjectGridProps) {
  const shouldReduceMotion = useReducedMotion();

  const categoryLabel =
    getProjectCategoryLabel(activeFilter);

  // ==================================================
  // Animation configuration
  // ==================================================

  const variants = shouldReduceMotion
    ? reducedMotionVariants
    : projectGridVariants;

  const transition = shouldReduceMotion
    ? projectTransitions.reduced
    : projectTransitions.normal;

  return (
    <div className="min-w-0">
      {/* Project results counter */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p
          aria-live="polite"
          aria-atomic="true"
          className="text-sm text-muted"
        >
          Showing{" "}

          <span className="font-semibold text-foreground">
            {projects.length}
          </span>

          {" "}of {totalProjects}{" "}

          {totalProjects === 1
            ? "project"
            : "projects"}

          {activeFilter !== "all" && (
            <span className="sr-only">
              {" "}in {categoryLabel}
            </span>
          )}
        </p>

        {activeFilter !== "all" && (
          <span className="rounded-lg border border-accent/20 bg-accent/5 px-3 py-1.5 text-xs font-medium text-accent">
            {categoryLabel}
          </span>
        )}
      </div>

      {/* Empty state */}
      {projects.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-background px-6 py-16 text-center">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 text-accent">
            <FolderSearch
              size={30}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>

          <h4 className="text-lg font-semibold text-foreground">
            No projects found
          </h4>

          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
            There are no projects matching the
            current selection. Try choosing a
            different category.
          </p>

          {onResetFilter &&
            activeFilter !== "all" && (
              <button
                type="button"
                onClick={onResetFilter}
                className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover dark:text-background"
              >
                <RotateCcw
                  size={16}
                  aria-hidden="true"
                />

                View All Projects
              </button>
            )}
        </div>
      )}

      {/* Responsive project gallery */}
      <ul
        aria-label="Portfolio projects"
        className="relative grid grid-cols-1 items-stretch gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6"
      >
        <AnimatePresence
          initial={false}
          mode={
            shouldReduceMotion
              ? "sync"
              : "popLayout"
          }
        >
          {projects.map((project) => (
            <motion.li
              key={project.id}
              layout={!shouldReduceMotion}
              variants={variants}
              initial={
                shouldReduceMotion
                  ? false
                  : "hidden"
              }
              animate="visible"
              exit="exit"
              transition={transition}
              className="min-w-0"
            >
              <ProjectCard
                project={project}
                isLoading={isLoading}
                onViewDetails={onViewDetails}
              />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
