
import { projectCategories } from "../data/projects";

import type {
  Project,
  ProjectFilter,
} from "../types/project";

// ==================================================
// Category count types
// ==================================================

export type ProjectCategoryCounts =
  Record<ProjectFilter, number>;

// ==================================================
// Filter projects by category
// ==================================================

export function filterProjects<T extends Project>(
  projects: T[],
  activeFilter: ProjectFilter,
): T[] {
  if (activeFilter === "all") {
    return projects;
  }

  return projects.filter((project) =>
    project.categories.includes(activeFilter),
  );
}

// ==================================================
// Calculate project category counts
// ==================================================

export function getProjectCategoryCounts(
  projects: Project[],
): ProjectCategoryCounts {
  const counts = Object.fromEntries(
    projectCategories.map((category) => [
      category.id,
      filterProjects(projects, category.id).length,
    ]),
  ) as ProjectCategoryCounts;

  return counts;
}

// ==================================================
// Retrieve category label
// ==================================================

export function getProjectCategoryLabel(
  filter: ProjectFilter,
): string {
  return (
    projectCategories.find(
      (category) => category.id === filter,
    )?.label ?? "All Projects"
  );
}
