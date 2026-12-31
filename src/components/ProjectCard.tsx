
import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Star,
} from "lucide-react";

import { FaGithub } from "react-icons/fa6";

import { ProjectVisual } from "./ProjectVisual";
import { ProjectStatus } from "./ProjectStatus";
import { ProjectTechnologyTags } from "./ProjectTechnologyTags";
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

interface ProjectCardProps {
  project: EnrichedProject;
  isLoading?: boolean;
  onViewDetails?: (project: EnrichedProject) => void;
}

// ==================================================
// Date formatting
// ==================================================

function formatProjectDate(date: string): string {
  const parsedDate = new Date(`${date}-01T00:00:00Z`);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return new Intl.DateTimeFormat("en-CA", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsedDate);
}

// ==================================================
// Project card
// ==================================================

export function ProjectCard({
  project,
  isLoading = false,
  onViewDetails,
}: ProjectCardProps) {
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

  const projectDate =
    project.completionDate ?? project.startDate;

  const visibleMetrics = project.metrics.slice(0, 2);

  return (
    <motion.article
      whileHover={
        enableHoverMotion
          ? { y: -5 }
          : undefined
      }
      transition={
        shouldReduceMotion
          ? projectTransitions.reduced
          : projectTransitions.normal
      }
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-background transition-colors hover:border-accent/40"
    >
      {/* Project visual */}
      <div className="relative overflow-hidden">
        <ProjectVisual
          project={project}
          className="min-h-48"
        />

        {project.featured && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-lg border border-accent/20 bg-background/90 px-2.5 py-1.5 text-xs font-medium text-accent">
            <Star
              size={12}
              aria-hidden="true"
            />

            Featured
          </span>
        )}
      </div>

      {/* Project content */}
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        {/* Status and date */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <ProjectStatus status={project.status} />

          {projectDate && (
            <span className="inline-flex items-center gap-1.5 text-xs text-muted">
              <CalendarDays
                size={13}
                aria-hidden="true"
              />

              {formatProjectDate(projectDate)}
            </span>
          )}
        </div>

        {/* Title and description */}
        <div>
          <h4 className="break-words text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-accent">
            {project.title}
          </h4>

          <p className="mt-1.5 text-sm font-medium leading-relaxed text-accent">
            {project.tagline}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-muted">
            {project.description}
          </p>
        </div>

        {/* Selected technical achievements */}
        {visibleMetrics.length > 0 && (
          <dl
            aria-label="Selected project achievements"
            className="grid grid-cols-2 gap-2"
          >
            {visibleMetrics.map((metric) => (
              <div
                key={metric.label}
                className="flex min-w-0 flex-col rounded-lg border border-border bg-surface p-3"
              >
                <dt className="order-2 mt-1 text-xs leading-relaxed text-muted">
                  {metric.label}
                </dt>

                <dd className="order-1 break-words font-mono text-lg font-bold text-accent">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {/* Technology stack */}
        <div className="mt-auto pt-1">
          <h5 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted">
            Technologies
          </h5>

          <ProjectTechnologyTags
            technologies={project.technologies}
            maxVisible={4}
          />
        </div>

        {/* Repository metadata */}
        <div className="border-t border-border pt-4">
          <ProjectRepositoryStats
            github={project.github}
            isLoading={isLoading}
          />
        </div>

        {/* Project actions */}
        {(onViewDetails || !repositoryUnavailable) && (
          <div className="flex flex-wrap items-center gap-2">
            {onViewDetails && (
              <button
                type="button"
                onClick={() => onViewDetails(project)}
                aria-label={`View details for ${project.title}`}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-accent-hover dark:text-background"
              >
                View Details

                <ArrowRight
                  size={14}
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
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-border bg-surface px-3 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
              >
                <FaGithub
                  size={15}
                  aria-hidden="true"
                />

                Repository

                <ArrowUpRight
                  size={12}
                  aria-hidden="true"
                />
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}
