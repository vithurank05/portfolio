
import type { ReactNode } from "react";

import {
  FileText,
  UserRound,
  Layers,
  Cpu,
  Code2,
  ChartNoAxesCombined,
  Images,
  ExternalLink,
  Users,
  Check,
  Link2,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import { FaGithub } from "react-icons/fa6";

import { ProjectVisual } from "./ProjectVisual";
import { ProjectStatus } from "./ProjectStatus";
import { ProjectMetrics } from "./ProjectMetrics";
import { ProjectTechnologyTags } from "./ProjectTechnologyTags";
import { ProjectRepositoryStats } from "./ProjectRepositoryStats";
import { ProjectFeatureList } from "./ProjectFeatureList";
import { ProjectScreenshots } from "./ProjectScreenshots";

import {
  getRepositoryUrl,
} from "../services/github";

import {
  getProjectCategoryLabel,
} from "../utils/projectFilters";

import type {
  EnrichedProject,
} from "../types/github";

// ==================================================
// Component properties
// ==================================================

interface ProjectDetailsProps {
  project: EnrichedProject;
  isLoading?: boolean;
  titleId: string;
}

interface DetailSectionProps {
  title: string;
  icon: LucideIcon;
  children: ReactNode;
}

// ==================================================
// Reusable detail section
// ==================================================

function DetailSection({
  title,
  icon: Icon,
  children,
}: DetailSectionProps) {
  return (
    <section className="border-t border-border pt-7">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
          <Icon
            size={20}
            aria-hidden="true"
          />
        </div>

        <h3 className="text-lg font-semibold tracking-tight text-foreground">
          {title}
        </h3>
      </div>

      {children}
    </section>
  );
}

// ==================================================
// Reusable detail list
// ==================================================

function DetailList({
  items,
}: {
  items: string[];
}) {
  return (
    <ul className="space-y-3">
      {items.map((item, index) => (
        <li
          key={`${index}-${item}`}
          className="flex items-start gap-3"
        >
          <Check
            size={16}
            className="mt-1 shrink-0 text-accent"
            aria-hidden="true"
          />

          <span className="text-sm leading-relaxed text-muted">
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

// ==================================================
// Date formatting
// ==================================================

function formatProjectDate(
  value?: string,
): string | null {
  if (!value) {
    return null;
  }

  const date = new Date(
    `${value}-01T00:00:00Z`,
  );

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return new Intl.DateTimeFormat("en-CA", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

// ==================================================
// Project details
// ==================================================

export function ProjectDetails({
  project,
  isLoading = false,
  titleId,
}: ProjectDetailsProps) {
  const startDate = formatProjectDate(
    project.startDate,
  );

  const completionDate = formatProjectDate(
    project.completionDate,
  );

  const repositoryUrl = getRepositoryUrl(
    project.links.repository,
  );

  const repositoryUnavailable =
    project.github.error?.code === "not-found" ||
    project.github.error?.code === "unauthorized";

  const additionalLinks = [
    {
      label: "Live Demo",
      url: project.links.demo,
    },
    {
      label: "Documentation",
      url: project.links.documentation,
    },
    {
      label: "Project Trailer",
      url: project.links.trailer,
    },
  ].filter(
    (link): link is {
      label: string;
      url: string;
    } => Boolean(link.url),
  );

  return (
    <div className="min-w-0">
      {/* Project visual */}
      <ProjectVisual
        project={project}
        className="min-h-56 sm:min-h-72"
      />

      <div className="space-y-8 p-5 sm:p-8">
        {/* Project heading */}
        <header>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <ProjectStatus
              status={project.status}
            />

            {project.featured && (
              <span className="rounded-lg bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                Featured Project
              </span>
            )}
          </div>

          <h2
            id={titleId}
            className="text-2xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            {project.title}
          </h2>

          <p className="mt-3 text-base font-medium text-accent sm:text-lg">
            {project.tagline}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
            <span className="inline-flex items-center gap-2">
              <Users
                size={16}
                aria-hidden="true"
              />

              {project.type === "individual"
                ? "Independent Project"
                : "Team Project"}
            </span>

            {project.teamSize !== undefined && (
              <span>
                {project.teamSize}{" "}
                {project.teamSize === 1
                  ? "team member"
                  : "team members"}
              </span>
            )}

            {startDate && (
              <span>Started {startDate}</span>
            )}

            {completionDate && (
              <span>
                Completed {completionDate}
              </span>
            )}
          </div>

          {/* Project categories */}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.categories.map(
              (category) => (
                <span
                  key={category}
                  className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-muted"
                >
                  {getProjectCategoryLabel(
                    category,
                  )}
                </span>
              ),
            )}
          </div>
        </header>

        {/* Project metrics */}
        {project.metrics.length > 0 && (
          <DetailSection
            title="Project Highlights"
            icon={ChartNoAxesCombined}
          >
            <ProjectMetrics
              metrics={project.metrics}
            />
          </DetailSection>
        )}

        {/* Project overview */}
        <DetailSection
          title="Project Overview"
          icon={FileText}
        >
          <p className="whitespace-pre-line text-sm leading-relaxed text-muted sm:text-base">
            {project.overview}
          </p>
        </DetailSection>

        {/* Role and contributions */}
        <DetailSection
          title="My Role & Contributions"
          icon={UserRound}
        >
          <div className="mb-5 rounded-xl border border-accent/20 bg-accent/5 p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-muted">
              Project Role
            </p>

            <p className="mt-2 font-semibold text-foreground">
              {project.role}
            </p>
          </div>

          <DetailList
            items={project.contributions}
          />
        </DetailSection>

        {/* Key features */}
        {project.features.length > 0 && (
          <DetailSection
            title="Key Features"
            icon={Layers}
          >
            <ProjectFeatureList
              features={project.features}
            />
          </DetailSection>
        )}

        {/* Technology stack */}
        <DetailSection
          title="Technology Stack"
          icon={Cpu}
        >
          {project.status ===
            "in-development" && (
            <p className="mb-4 text-sm leading-relaxed text-muted">
              Includes current and intended
              technologies as the project
              continues to develop.
            </p>
          )}

          <ProjectTechnologyTags
            technologies={project.technologies}
          />
        </DetailSection>

        {/* Technical challenges */}
        {Boolean(project.challenges?.length) && (
          <DetailSection
            title="Technical Challenges"
            icon={Code2}
          >
            <DetailList
              items={project.challenges ?? []}
            />
          </DetailSection>
        )}

        {/* Project outcomes */}
        {Boolean(project.outcomes?.length) && (
          <DetailSection
            title="Project Outcomes"
            icon={ChartNoAxesCombined}
          >
            <DetailList
              items={project.outcomes ?? []}
            />
          </DetailSection>
        )}

        {/* Screenshots */}
        {project.screenshots.length > 0 && (
          <DetailSection
            title="Screenshots & Media"
            icon={Images}
          >
            <ProjectScreenshots
              screenshots={project.screenshots}
            />
          </DetailSection>
        )}

        {/* Repository and external links */}
        <DetailSection
          title="Project Links"
          icon={Link2}
        >
          <div className="space-y-5">
            <ProjectRepositoryStats
              github={project.github}
              isLoading={isLoading}
            />

            <div className="flex flex-wrap gap-3">
              {!repositoryUnavailable && (
                <a
                  href={repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover dark:text-background"
                >
                  <FaGithub
                    size={18}
                    aria-hidden="true"
                  />

                  View Repository

                  <ExternalLink
                    size={14}
                    aria-hidden="true"
                  />

                  <span className="sr-only">
                    (opens in a new tab)
                  </span>
                </a>
              )}

              {additionalLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  {link.label}

                  <ExternalLink
                    size={14}
                    aria-hidden="true"
                  />

                  <span className="sr-only">
                    (opens in a new tab)
                  </span>
                </a>
              ))}
            </div>

            {repositoryUnavailable && (
              <p className="text-sm text-muted">
                The repository is currently
                unavailable through GitHub.
              </p>
            )}
          </div>
        </DetailSection>
      </div>
    </div>
  );
}
