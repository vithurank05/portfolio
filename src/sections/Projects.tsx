
import {
  useMemo,
  useState,
} from "react";

import { SectionContainer } from "../components/SectionContainer";
import { SectionHeading } from "../components/SectionHeading";
import { FeaturedProjects } from "../components/FeaturedProjects";
import { ProjectFilter } from "../components/ProjectFilter";
import { ProjectGrid } from "../components/ProjectGrid";
import { ProjectModal } from "../components/ProjectModal";
import { Reveal } from "../components/Reveal";

import { projectsContent } from "../data/projects";

import {
  useGitHubProjects,
} from "../hooks/useGitHubProjects";

import {
  filterProjects,
} from "../utils/projectFilters";

import type {
  ProjectFilter as ProjectFilterType,
} from "../types/project";

import type {
  EnrichedProject,
} from "../types/github";

// ==================================================
// Projects section
// ==================================================

export function Projects() {
  const {
    projects,
    isLoading,
  } = useGitHubProjects();

  // ==================================================
  // Category selection state
  // ==================================================

  const [activeFilter, setActiveFilter] =
    useState<ProjectFilterType>("all");

  // ==================================================
  // Selected project state
  // ==================================================

  const [selectedProjectId, setSelectedProjectId] =
    useState<string | null>(null);

  // ==================================================
  // Derived filtered project data
  // ==================================================

  const filteredProjects = useMemo(
    () => filterProjects(projects, activeFilter),
    [projects, activeFilter],
  );

  // ==================================================
  // Retrieve selected project
  // ==================================================

  const selectedProject =
    projects.find(
      (project) =>
        project.id === selectedProjectId,
    ) ?? null;

  // ==================================================
  // Project detail handlers
  // ==================================================

  function handleViewDetails(
    project: EnrichedProject,
  ) {
    setSelectedProjectId(project.id);
  }

  function handleCloseDetails() {
    setSelectedProjectId(null);
  }

  // ==================================================
  // Section layout
  // ==================================================

  return (
    <>
      <SectionContainer
        id="projects"
        headingId="projects-heading"
        variant="surface"
      >
        {/* Main section heading */}
        <SectionHeading
          id="projects-heading"
          number={projectsContent.heading.number}
          eyebrow={projectsContent.heading.eyebrow}
          title={projectsContent.heading.title}
          description={projectsContent.heading.description}
        />

        {/* Featured projects */}
        <Reveal
          direction="up"
          duration={0.5}
          distance={20}
        >
          <FeaturedProjects
            projects={projects}
            isLoading={isLoading}
            onViewDetails={handleViewDetails}
          />
        </Reveal>

        {/* All projects gallery */}
        <section
          aria-labelledby="all-projects-heading"
          className="min-w-0 border-t border-border pt-12 sm:pt-16"
        >
          <Reveal
            direction="up"
            duration={0.5}
            distance={20}
          >
            <div className="mb-8">
              <h3
                id="all-projects-heading"
                className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                All Projects
              </h3>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                Explore my academic, collaborative,
                and independent technical projects.
              </p>
            </div>
          </Reveal>

          {/* Category filters */}
          <ProjectFilter
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            projects={projects}
          />

          {/* Filtered project gallery */}
          <ProjectGrid
            projects={filteredProjects}
            totalProjects={projects.length}
            activeFilter={activeFilter}
            isLoading={isLoading}
            onViewDetails={handleViewDetails}
            onResetFilter={() =>
              setActiveFilter("all")
            }
          />
        </section>
      </SectionContainer>

      {/* Selected project modal */}
      {selectedProject && (
        <ProjectModal
          key={selectedProject.id}
          project={selectedProject}
          isLoading={isLoading}
          onClose={handleCloseDetails}
        />
      )}
    </>
  );
}
