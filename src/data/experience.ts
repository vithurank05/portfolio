
export type ExperienceCategory =
  | "work"
  | "volunteer"
  | "clubs";

export type ExperienceFilter =
  | "all"
  | ExperienceCategory;

export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string | null;
  category: ExperienceCategory;
  description: string;
  responsibilities: string[];
  skills: string[];
  featured: boolean;
}

export const experienceContent = {
  heading: {
    number: "03",
    eyebrow: "Professional Journey",
    title: "Experience",
    description:
      "Professional experience, community involvement, and extracurricular activities.",
  },
} as const;

export const experienceCategories: {
  id: ExperienceFilter;
  label: string;
}[] = [
  {
    id: "all",
    label: "All",
  },
  {
    id: "work",
    label: "Work",
  },
  {
    id: "volunteer",
    label: "Volunteer",
  },
  {
    id: "clubs",
    label: "Clubs",
  },
];

export const experienceEntries: ExperienceEntry[] = [

  // ============================
  // PROFESSIONAL EXPERIENCE
  // ============================

  {
    id: "tim-hortons",

    organization: "Tim Hortons",

    role: "Team Member — Shift Scheduling Support",

    location: "Scarborough, Ontario, Canada",

    startDate: "2026-01",

    endDate: null,

    category: "work",

    description:
      "Supporting daily restaurant operations and workforce scheduling in a fast-paced team environment.",

    responsibilities: [
      "Supported workforce scheduling using digital management systems, maintaining accurate employee availability and helping resolve scheduling conflicts.",

      "Coordinated staffing requirements and organized scheduling records to support daily operations.",

      "Applied attention to detail, problem-solving, and effective communication in a fast-paced work environment.",
    ],

    skills: [
      "Workforce Scheduling",
      "Digital Management Systems",
      "Problem-Solving",
      "Communication",
      "Teamwork",
    ],

    featured: false,
  },

  {
    id: "lakeridge-health",

    organization: "Lakeridge Health",

    role: "Research Assistant",

    location: "Oshawa, Ontario, Canada",

    startDate: "2025-07",

    endDate: "2025-08",

    category: "work",

    description:
      "Contributed to virtual reality research and the development of interactive healthcare training applications.",

    responsibilities: [
      "Developed and supported components of a VR-based medical training application using Unity and C#, implementing interactive functionality.",

      "Troubleshot application issues and refined interactive scene flows and user interface elements based on testing and stakeholder feedback.",

      "Collaborated with academic supervisors and healthcare partners to document feedback, resolve usability issues, and improve application functionality.",
    ],

    skills: [
      "Unity",
      "C#",
      "Virtual Reality",
      "Software Development",
      "Debugging",
      "Usability Testing",
      "Technical Documentation",
      "Collaboration",
    ],

    featured: true,
  },

  {
    id: "blue-notes",

    organization: "Blue Notes",

    role: "Sales Associate",

    location: "Scarborough, Ontario, Canada",

    startDate: "2024-06",

    endDate: "2024-09",

    category: "work",

    description:
      "Supported retail operations through customer service, inventory management, and merchandising.",

    responsibilities: [
      "Assisted customers with product selection and accurately processed sales, returns, and exchanges.",

      "Organized inventory by receiving shipments, tagging merchandise, and maintaining a clean stockroom.",

      "Supported merchandising activities and maintained organized store displays.",
    ],

    skills: [
      "Customer Service",
      "Inventory Management",
      "Communication",
      "Attention to Detail",
      "Teamwork",
    ],

    featured: false,
  },

  {
    id: "aw",

    organization: "A&W",

    role: "Team Member",

    location: "Toronto, Ontario, Canada",

    startDate: "2024-04",

    endDate: "2024-09",

    category: "work",

    description:
      "Contributed to efficient restaurant operations while maintaining customer service and food safety standards.",

    responsibilities: [
      "Provided customer service by accurately processing orders, payments, and customer requests.",

      "Collaborated with team members to prepare orders efficiently during peak operating hours.",

      "Maintained cleanliness and followed food safety procedures throughout daily operations.",
    ],

    skills: [
      "Customer Service",
      "Teamwork",
      "Time Management",
      "Communication",
      "Operational Efficiency",
    ],

    featured: false,
  },

  // ============================
  // VOLUNTEER EXPERIENCE
  // ============================

  {
    id: "youth-empowerment",

    organization: "Youth Empowerment",

    role: "Volunteer",

    location: "Scarborough, Ontario, Canada",

    startDate: "2022-01",

    endDate: null,

    category: "volunteer",

    description:
      "Supporting youth development through educational activities, STEM learning, and community engagement.",

    responsibilities: [
      "Supported children during STEM-focused activities by explaining concepts clearly and in an age-appropriate manner.",

      "Organized hands-on activities, maintained a safe and engaging environment, and helped participants stay on task.",

      "Collaborated with fellow volunteers to support camp programming, teamwork, problem-solving, and participation.",
    ],

    skills: [
      "STEM Education",
      "Mentorship",
      "Leadership",
      "Communication",
      "Community Engagement",
      "Teamwork",
    ],

    featured: false,
  },

  // ============================
  // UNIVERSITY CLUBS
  // ============================

  {
    id: "computer-science-club",

    organization: "Computer Science Club",

    role: "General Member",

    location: "Oshawa, Ontario, Canada",

    startDate: "2023-09",

    endDate: null,

    category: "clubs",

    description:
      "Engaging with the university's computer science community through technology and professional development activities.",

    responsibilities: [
      "Participate in computer science, technology, and professional development events.",

      "Connect with fellow students to discuss coursework, technical interests, and career opportunities.",
    ],

    skills: [
      "Professional Development",
      "Technical Networking",
      "Collaboration",
      "Continuous Learning",
    ],

    featured: false,
  },

  {
    id: "tamil-student-association",

    organization: "Tamil Student Association",

    role: "General Member",

    location: "Oshawa, Ontario, Canada",

    startDate: "2024-09",

    endDate: null,

    category: "clubs",

    description:
      "Participating in cultural engagement, community involvement, and student connection initiatives.",

    responsibilities: [
      "Participate in cultural engagement and community involvement events.",

      "Engage with fellow members and support student association activities.",
    ],

    skills: [
      "Community Engagement",
      "Communication",
      "Collaboration",
      "Cultural Awareness",
    ],

    featured: false,
  },
];
