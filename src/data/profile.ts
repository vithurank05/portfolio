
// Centralized portfolio profile information

export const profile = {
  firstName: "Vithuran",
  lastName: "Kankatharan",
  fullName: "Vithuran Kankatharan",
  initials: "VK",

  title: "Computer Science Student",

  education: {
    university: "Ontario Tech University",
    program: "Bachelor of Science (Honours) in Computer Science",
    startYear: 2023,
    expectedGraduationYear: 2028,
    location: "Oshawa, Ontario, Canada",
  },

  description:
    "Computer Science student at Ontario Tech University passionate about technology, innovation, and problem-solving. Exploring diverse areas of computing through practical projects, research, and continuous learning.",

  availability: {
    isAvailable: true,
    message: "Open to Summer 2027, Fall 2027 & Winter 2028 opportunities",
  },

  social: {
    github: "https://github.com/vithurank05",
    linkedin: "https://www.linkedin.com/in/vithuran-kankatharan-2b046a21b/",
    email: "vithuran.kankatharan@ontariotechu.net",
  },
} as const;
