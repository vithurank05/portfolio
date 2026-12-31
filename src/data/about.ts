
import { projectStatistics } from "./projects";

export type InterestIcon =
  | "code"
  | "cloud"
  | "chart"
  | "shield";

export interface TechnicalInterest {
  id: string;
  title: string;
  description: string;
  icon: InterestIcon;
}

export interface AboutStatistic {
  id: string;
  value: string;
  label: string;
}

export const aboutContent = {
  heading: {
    number: "01",
    eyebrow: "Get to Know Me",
    title: "About Me",
    description:
      "A little about who I am, what drives me, and my interests in technology.",
  },

  biography: {
    title: "Curiosity. Innovation. Continuous Learning.",

    paragraphs: [
      "I'm a Computer Science student at Ontario Tech University with a passion for understanding how technology works and how it can solve real-world problems.",

      "My experience spans application development, virtual reality research, software testing, and interactive data visualization. Through academic projects and professional experiences, I've developed a strong appreciation for problem-solving, collaboration, and building meaningful solutions.",

      "I'm continuously expanding my knowledge through hands-on projects and exploring emerging technologies, with growing interests in cloud infrastructure, data analytics, networking, cybersecurity, and modern software systems.",
    ],
  },
} as const;

export const technicalInterests: TechnicalInterest[] = [
  {
    id: "software-systems",
    title: "Software & Systems",
    description:
      "Building reliable applications and exploring scalable software architecture.",
    icon: "code",
  },
  {
    id: "cloud-infrastructure",
    title: "Cloud & Infrastructure",
    description:
      "Exploring cloud computing, containerization, automation, and infrastructure management.",
    icon: "cloud",
  },
  {
    id: "data-intelligence",
    title: "Data & Intelligence",
    description:
      "Transforming information into meaningful insights through analytics and visualization.",
    icon: "chart",
  },
  {
    id: "networking-security",
    title: "Networking & Security",
    description:
      "Understanding connected systems, network architecture, and cybersecurity fundamentals.",
    icon: "shield",
  },
];

export const aboutStatistics: AboutStatistic[] = [
  {
    id: "projects",
    value: String(projectStatistics.total),
    label: "Portfolio Projects",
  },
  {
    id: "graduation",
    value: "2028",
    label: "Expected Graduation",
  },
  {
    id: "availability",
    value: "3",
    label: "Available Work Terms",
  },
];
