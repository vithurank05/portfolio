
// Available portfolio section identifiers
export type SectionId =
  | "about"
  | "education"
  | "experience"
  | "projects"
  | "skills"
  | "contact";

// Structure of a navigation item
export interface NavigationItem {
  id: SectionId;
  label: string;
  href: string;
}

