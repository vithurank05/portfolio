
// Project categories used throughout the portfolio.
export type ProjectCategory =
  | "cloud-systems"
  | "data-fintech"
  | "web"
  | "mobile"
  | "qa-testing"
  | "virtual-reality"
  | "desktop"
  | "game-development";

// Includes the option to display every project.
export type ProjectFilter = "all" | ProjectCategory;

// Represents the current development status.
export type ProjectStatus =
  | "completed"
  | "in-development"
  | "planned"
  | "archived";

// Distinguishes individual projects from team projects.
export type ProjectType = "individual" | "team";

// Icon identifiers for project cards.
export type ProjectIcon =
  | "cloud"
  | "chart"
  | "gamepad"
  | "globe"
  | "headset"
  | "dashboard"
  | "messages"
  | "database"
  | "bank"
  | "smartphone"
  | "code";

// Defines a project category filter option.
export interface ProjectCategoryOption {
  id: ProjectFilter;
  label: string;
}

// Represents a measurable project achievement.
export interface ProjectMetric {
  label: string;
  value: string;
  description?: string;
}

// Represents a project screenshot.
export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

// Represents a project feature.
export interface ProjectFeature {
  title: string;
  description: string;
  status: "implemented" | "in-development" | "planned";
}

// Identifies a GitHub repository.
export interface ProjectRepository {
  owner: string;
  name: string;
}

// Optional external project resources.
export interface ProjectLinks {
  repository: ProjectRepository;
  demo?: string;
  documentation?: string;
  trailer?: string;
}

// Main portfolio project data structure.
export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  overview: string;

  categories: ProjectCategory[];
  status: ProjectStatus;
  type: ProjectType;
  icon: ProjectIcon;

  startDate?: string;
  completionDate?: string;

  featured: boolean;
  featuredOrder?: number;

  technologies: string[];

  role: string;
  teamSize?: number;

  contributions: string[];
  features: ProjectFeature[];
  metrics: ProjectMetric[];

  challenges?: string[];
  outcomes?: string[];

  screenshots: ProjectScreenshot[];
  links: ProjectLinks;
}
