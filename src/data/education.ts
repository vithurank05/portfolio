
import { profile } from "./profile";

export type EducationStatus =
  | "in-progress"
  | "completed";

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  location: string;
  startYear: number;
  expectedGraduationYear: number;
  status: EducationStatus;
  description: string;
  areasOfStudy: string[];
  website: string;
}

export const educationContent = {
  heading: {
    number: "02",
    eyebrow: "Academic Background",
    title: "Education",
    description:
      "My academic journey and foundation in computer science.",
  },
} as const;

export const educationEntries: EducationEntry[] = [
  {
    id: "ontario-tech-university",

    institution: profile.education.university,

    degree: profile.education.program,

    location: profile.education.location,

    startYear: profile.education.startYear,

    expectedGraduationYear:
      profile.education.expectedGraduationYear,

    status: "in-progress",

    description:
      "Developing a strong foundation in computing through theoretical learning, practical application, collaborative projects, and technical problem-solving. Exploring diverse areas of computer science while strengthening analytical thinking, software engineering practices, and technical skills.",

    areasOfStudy: [
      "Software Development",
      "Data Structures & Algorithms",
      "Computer Networks",
      "Database Systems",
      "Software Quality Assurance",
      "Web & Mobile Development",
      "Computer Science Theory",
    ],

    website: "https://ontariotechu.ca/",
  },
];
