
import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowUpRight,
  ArrowRight,
  Star,
} from "lucide-react";

import { FaGithub } from "react-icons/fa6";

import { ProjectVisual } from "./ProjectVisual";
import { ProjectStatus } from "./ProjectStatus";
import { ProjectTechnologyTags } from "./ProjectTechnologyTags";
import { ProjectMetrics } from "./ProjectMetrics";
import { ProjectRepositoryStats } from "./ProjectRepositoryStats";

import { useCanHover } from "../hooks/useCanHover";

import {
  projectTransitions,
} from "../utils/projectMotion";

import { getRepositoryUrl } from "../services/github";

import type { EnrichedProject } from "../types/github";

// ==================================================
// Component properties
// ==================================================

interface FeaturedProjectProps {
  project: EnrichedProject;
  isLoading?: boolean;
  onViewDetails?: (project: EnrichedProject) => void;
}

// ==================================================
// Featured project
// ==================================================

export function FeaturedProject({
  project,
  isLoading = false,
  onViewDetails,
}: FeaturedProjectProps) {
  const shouldReduceMotion = useReducedMotion();

  const canHover = useCanHover();

  const enableHoverMotion =
    canHover && !shouldReduceMotion;

  const repositoryUrl = getRepositoryUrl(
    project.links.repository,
  );

  const repositoryUnavailable =
    project.github.error?.code === "not-found" ||
    project.github.error?.code === "unauthorized";

  return (
    <motion.article
      whileHover={
        enableHoverMotion
          ? { y: -3 }
          : undefined
      }
      transition={
        shouldReduceMotion
          ? projectTransitions.reduced
          : projectTransitions.normal
      }
      className="grid min-w-0 overflow-hidden rounded-3xl border border-border bg-surface transition-colors hover:border-accent/40 lg:grid-cols-[0.85fr_1.15fr]"
    >
      {/* Project visual */}
      <ProjectVisual
        project={project}
        className="min-h-56 lg:min-h-full"
      />

      <div className="flex min-w-0 flex-col gap-6 p-6 sm:p-8 lg:p-10">
        {/* Project labels */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-accent">
            <Star
              size={14}
              aria-hidden="true"
            />

            Featured Project
          </span>

          <ProjectStatus status={project.status} />
        </div>

        {/* Project information */}
        <div>
          <h4 className="break-words text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {project.title}
          </h4>

          <p className="mt-2 text-sm font-medium text-accent sm:text-base">
            {project.tagline}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            {project.description}
          </p>
        </div>

        {/* Technical achievements */}
        <ProjectMetrics
          metrics={project.metrics}
          maxVisible={3}
        />

        {/* Technology stack */}
        <div>
          <h5 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
            Technology Stack
          </h5>

          <ProjectTechnologyTags
            technologies={project.technologies}
          />
        </div>

        {/* Repository metadata and actions */}
        <div className="mt-auto border-t border-border pt-5">
          <ProjectRepositoryStats
            github={project.github}
            isLoading={isLoading}
          />

          <div className="mt-5 flex flex-wrap gap-3">
            {onViewDetails && (
              <button
                type="button"
                onClick={() => onViewDetails(project)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover dark:text-background"
              >
                View Project

                <ArrowRight
                  size={16}
                  aria-hidden="true"
                />
              </button>
            )}

            {!repositoryUnavailable && (
              <a
                href={repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} on GitHub`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
              >
                <FaGithub
                  size={17}
                  aria-hidden="true"
                />

                Repository

                <ArrowUpRight
                  size={14}
                  aria-hidden="true"
                />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
