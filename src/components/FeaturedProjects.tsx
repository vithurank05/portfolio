
import { useState } from "react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { FeaturedProject } from "./FeaturedProject";

import type { EnrichedProject } from "../types/github";

interface FeaturedProjectsProps {
  projects: EnrichedProject[];
  isLoading?: boolean;
  onViewDetails?: (project: EnrichedProject) => void;
}

export function FeaturedProjects({
  projects,
  isLoading = false,
  onViewDetails,
}: FeaturedProjectsProps) {
  const shouldReduceMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);

  const featuredProjects = projects
    .filter((project) => project.featured)
    .sort(
      (a, b) =>
        (a.featuredOrder ?? Number.MAX_SAFE_INTEGER) -
        (b.featuredOrder ?? Number.MAX_SAFE_INTEGER),
    );

  const total = featuredProjects.length;

  if (total === 0) {
    return null;
  }

  const safeIndex = activeIndex % total;

  const activeProject = featuredProjects[safeIndex];

  function navigate(direction: number) {
    setActiveIndex(
      (previous) =>
        ((previous % total) + direction + total) % total,
    );
  }

  const navigationButtonClass =
    "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-muted transition-colors hover:border-accent/50 hover:text-accent";

  return (
    <section
      aria-labelledby="featured-projects-heading"
      aria-roledescription="carousel"
      className="mb-16"
    >
      {/* Section header */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3
            id="featured-projects-heading"
            className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            Featured Projects
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
            Selected projects highlighting my technical
            interests and practical experience.
          </p>
        </div>

        {total > 1 && (
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Previous featured project"
              className={navigationButtonClass}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>

            <span
              aria-hidden="true"
              className="font-mono text-xs text-muted"
            >
              {String(safeIndex + 1).padStart(2, "0")}
              {" / "}
              {String(total).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={() => navigate(1)}
              aria-label="Next featured project"
              className={navigationButtonClass}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Active featured project */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeProject.id}
          role="group"
          aria-roledescription="slide"
          aria-label={`${safeIndex + 1} of ${total}: ${activeProject.title}`}
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 10 }
          }
          animate={{ opacity: 1, y: 0 }}
          exit={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 0, y: -10 }
          }
          transition={{
            duration: shouldReduceMotion ? 0 : 0.2,
            ease: "easeOut",
          }}
        >
          <FeaturedProject
            project={activeProject}
            isLoading={isLoading}
            onViewDetails={onViewDetails}
          />
        </motion.div>
      </AnimatePresence>

      {/* Project navigation indicators */}
      {total > 1 && (
        <div
          role="group"
          aria-label="Choose a featured project"
          className="mt-6 flex flex-wrap items-center justify-center gap-1"
        >
          {featuredProjects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show ${project.title}`}
              aria-pressed={index === safeIndex}
              className="flex h-11 min-w-8 items-center justify-center rounded-md px-2"
            >
              <span
                aria-hidden="true"
                className={`h-2 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                  index === safeIndex
                    ? "w-8 bg-accent"
                    : "w-2 bg-muted/40 hover:bg-accent/60"
                }`}
              />
            </button>
          ))}
        </div>
      )}

      <p
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        Featured project {safeIndex + 1} of {total}:{" "}
        {activeProject.title}
      </p>
    </section>
  );
}
