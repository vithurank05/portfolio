
import type {
  Project,
  ProjectCategoryOption,
} from "../types/project";

// Projects section heading.
export const projectsContent = {
  heading: {
    number: "04",
    eyebrow: "Selected Work",
    title: "Projects",
    description:
      "A collection of technical projects exploring software development, cloud infrastructure, data intelligence, and emerging technologies.",
  },
  featured: {
    title: "Featured Projects",
    description:
      "Selected projects highlighting my technical interests, practical experience, and ongoing development.",
  },
  gallery: {
    title: "All Projects",
    description:
      "Explore my academic, collaborative, and independent technical projects.",
  },
};

// Project filter categories.
export const projectCategories: ProjectCategoryOption[] = [
  { id: "all", label: "All Projects" },
  { id: "cloud-systems", label: "Cloud & Systems" },
  { id: "data-fintech", label: "Data & FinTech" },
  { id: "web", label: "Web Development" },
  { id: "mobile", label: "Mobile Development" },
  { id: "qa-testing", label: "QA & Testing" },
  { id: "virtual-reality", label: "Virtual Reality" },
  { id: "desktop", label: "Desktop Applications" },
  { id: "game-development", label: "Game Development" },
];

// Centralized portfolio project inventory.
export const projects: Project[] = [
  // ==================================================
  // 01. CloudForge
  // ==================================================
  {
    id: "cloudforge",
    title: "CloudForge",
    tagline: "Cloud Infrastructure Management Platform",

    description:
      "A cloud infrastructure management platform designed to simplify application deployment, container orchestration, infrastructure monitoring, and resource management.",

    overview:
      "CloudForge is an independent engineering project focused on bringing cloud infrastructure operations into a centralized management interface. The platform is being developed to explore modern infrastructure architecture, distributed systems, containerization, deployment automation, and system observability.",

    categories: ["cloud-systems", "web"],
    status: "in-development",
    type: "individual",
    icon: "cloud",

    startDate: "2026-12",

    featured: true,
    featuredOrder: 1,

    technologies: [
      "Go",
      "Docker",
      "Kubernetes",
      "PostgreSQL",
      "Redis",
      "Prometheus",
      "GitHub Actions",
      "React",
      "TypeScript",
    ],

    role: "Independent Developer",

    contributions: [
      "Established the project repository and initial development direction.",
      "Designed the platform concept around centralized infrastructure management.",
      "Developing the application architecture with an emphasis on modularity and scalability.",
      "Exploring modern cloud infrastructure and DevOps engineering practices.",
    ],

    features: [
      {
        title: "Container Management",
        description:
          "Centralized management of containerized applications and services.",
        status: "in-development",
      },
      {
        title: "Deployment Automation",
        description:
          "Streamlined application deployment and infrastructure workflows.",
        status: "planned",
      },
      {
        title: "Infrastructure Monitoring",
        description:
          "Visualization of infrastructure health, performance, and resource utilization.",
        status: "planned",
      },
      {
        title: "Resource Orchestration",
        description:
          "Management of infrastructure resources and application scaling.",
        status: "planned",
      },
      {
        title: "CI/CD Integration",
        description:
          "Integration of automated build, testing, and deployment workflows.",
        status: "planned",
      },
    ],

    metrics: [],

    challenges: [
      "Designing a maintainable infrastructure management architecture.",
      "Coordinating multiple infrastructure services and technologies.",
      "Balancing scalability, usability, and operational reliability.",
    ],

    screenshots: [],

    links: {
      repository: {
        owner: "vithurank05",
        name: "CloudForge",
      },
    },
  },

  // ==================================================
  // 02. WealthHelpOS
  // ==================================================
  {
    id: "wealthhelpos",
    title: "WealthHelpOS",
    tagline: "Financial Intelligence Platform",

    description:
      "A financial intelligence platform bringing personal finance management, investment analytics, portfolio simulation, and financial insights into a modern application.",

    overview:
      "WealthHelpOS is an independent financial technology project focused on creating a centralized platform for understanding and managing personal finances. The application combines interactive financial dashboards with an evolving architecture intended to support portfolio analytics, financial forecasting, and intelligent financial insights.",

    categories: ["data-fintech", "web"],
    status: "in-development",
    type: "individual",
    icon: "chart",

    startDate: "2026-12",

    featured: true,
    featuredOrder: 2,

    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "React Query",
      "Framer Motion",
      "Vite",
    ],

    role: "Independent Full-Stack Developer",

    contributions: [
      "Established the frontend architecture using React and TypeScript.",
      "Implemented the initial financial overview dashboard.",
      "Created reusable financial statistic cards and portfolio chart components.",
      "Organized the application around modular components and centralized financial data.",
      "Established an incremental development and version control workflow.",
    ],

    features: [
      {
        title: "Financial Dashboard",
        description:
          "An interactive overview of financial metrics using initial mock financial data.",
        status: "implemented",
      },
      {
        title: "Portfolio Visualization",
        description:
          "Visual representation of portfolio performance through chart components.",
        status: "implemented",
      },
      {
        title: "Personal Finance Management",
        description:
          "Management of income, expenses, and financial activity.",
        status: "planned",
      },
      {
        title: "Portfolio Analytics",
        description:
          "Detailed analysis of investment holdings and portfolio performance.",
        status: "planned",
      },
      {
        title: "Financial Forecasting",
        description:
          "Financial projections and portfolio simulation capabilities.",
        status: "planned",
      },
      {
        title: "Intelligent Financial Insights",
        description:
          "Data-driven insights intended to improve financial understanding.",
        status: "planned",
      },
    ],

    metrics: [],

    challenges: [
      "Designing a scalable financial data architecture.",
      "Presenting complex financial information through intuitive visualizations.",
      "Maintaining accuracy and consistency across financial calculations.",
    ],

    screenshots: [],

    links: {
      repository: {
        owner: "vithurank05",
        name: "WealthHelpOS",
      },
    },
  },

  // ==================================================
  // 03. Campus Café
  // ==================================================
  {
    id: "campus-cafe",
    title: "Campus Café",
    tagline: "Time-Management Game with Behavioural AI",

    description:
      "A cozy single-player time-management game combining customer service, mental mathematics, resource management, and behavioural artificial intelligence.",

    overview:
      "Campus Café is an independently developed game created using Odin and Raylib. Players manage customer orders, calculate prices, and serve customers before their patience runs out while responding to a mischievous raccoon controlled by a behavioural AI system. The project emphasizes game architecture, state-based behaviour, testing, and iterative gameplay balancing.",

    categories: ["game-development", "desktop"],
    status: "completed",
    type: "individual",
    icon: "gamepad",

    completionDate: "2026-12",

    featured: true,
    featuredOrder: 3,

    technologies: [
      "Odin",
      "Raylib",
      "Behavioural AI",
      "Finite State Machines",
      "Steering Algorithms",
      "Automated Testing",
    ],

    role: "Independent Game Developer",
    teamSize: 1,

    contributions: [
      "Developed the core customer service and time-management gameplay systems.",
      "Implemented a five-state behavioural AI system for the raccoon enemy.",
      "Designed configurable difficulty levels and multiple gameplay modes.",
      "Separated input, update, and rendering responsibilities within the game architecture.",
      "Conducted automated testing and incorporated external playtester feedback.",
      "Prepared Windows release packaging and project documentation.",
    ],

    features: [
      {
        title: "Customer Management",
        description:
          "Customer orders, patience management, and timed service mechanics.",
        status: "implemented",
      },
      {
        title: "Mental Mathematics",
        description:
          "Interactive price calculation integrated into the gameplay loop.",
        status: "implemented",
      },
      {
        title: "Behavioural AI",
        description:
          "A raccoon enemy using patrol, stalking, stealing, stunned, and retreating states.",
        status: "implemented",
      },
      {
        title: "Difficulty System",
        description:
          "Three difficulty levels with configurable gameplay parameters.",
        status: "implemented",
      },
      {
        title: "Multiple Game Modes",
        description:
          "Four-minute demonstration and ten-minute full gameplay modes.",
        status: "implemented",
      },
      {
        title: "Data-Driven Configuration",
        description:
          "External configuration values supporting gameplay balancing and maintenance.",
        status: "implemented",
      },
    ],

    metrics: [
      {
        label: "Difficulty Levels",
        value: "3",
      },
      {
        label: "AI Behaviour States",
        value: "5",
      },
      {
        label: "Automated Tests Passed",
        value: "20/20",
      },
      {
        label: "Gameplay Modes",
        value: "2",
      },
      {
        label: "External Playtesters",
        value: "2",
      },
    ],

    challenges: [
      "Balancing gameplay difficulty across different player skill levels.",
      "Implementing predictable and responsive enemy behaviour.",
      "Managing game resources and maintaining a modular architecture.",
    ],

    outcomes: [
      "Delivered a playable Windows game with configurable difficulty settings.",
      "Passed all 20 automated tests in the final reported test run.",
      "Refined gameplay balancing using external playtester feedback.",
      "Produced supporting technical documentation and release materials.",
    ],

    screenshots: [],

    links: {
      repository: {
        owner: "vithurank05",
        name: "Hunter-s-Kitchen-Video-Game",
      },
    },
  },

  // ==================================================
  // 04. World News Sentiment Map
  // ==================================================
  {
    id: "world-news-sentiment-map",
    title: "World News Sentiment Map",
    tagline: "Interactive Global News Analytics",

    description:
      "A full-stack web application combining international news retrieval, sentiment analysis, and interactive geographical data visualization.",

    overview:
      "World News Sentiment Map explores how international news information can be transformed into an interactive visual experience. The application retrieves news through an external API, processes sentiment information, and presents geographical insights through an interactive map interface.",

    categories: ["data-fintech", "web"],
    status: "completed",
    type: "team",
    icon: "globe",

    completionDate: "2026-04",

    featured: true,
    featuredOrder: 4,

    technologies: [
      "Node.js",
      "Express.js",
      "Vue.js",
      "D3.js",
      "REST APIs",
      "Data Visualization",
      "Sentiment Analysis",
    ],

    role: "Team Developer",

    contributions: [
      "Contributed to the development of a full-stack news analytics application.",
      "Collaborated on integrating news retrieval and sentiment analysis workflows.",
      "Contributed to presenting geographical news information through interactive visualizations.",
      "Participated in integrating frontend and backend application components.",
    ],

    features: [
      {
        title: "News Retrieval",
        description:
          "Retrieval of international news articles through an external REST API.",
        status: "implemented",
      },
      {
        title: "Sentiment Analysis",
        description:
          "Processing news information to represent sentiment patterns.",
        status: "implemented",
      },
      {
        title: "Interactive World Map",
        description:
          "Geographical visualization of country-level news sentiment.",
        status: "implemented",
      },
    ],

    metrics: [
      {
        label: "Core Capabilities",
        value: "3",
      },
      {
        label: "External REST APIs",
        value: "1",
      },
    ],

    challenges: [
      "Transforming external news data into meaningful visual information.",
      "Coordinating data processing between frontend and backend components.",
      "Presenting geographical information through an intuitive interface.",
    ],

    outcomes: [
      "Delivered an interactive platform for exploring international news sentiment.",
      "Combined external data retrieval, analysis, and geographical visualization.",
    ],

    screenshots: [],

    links: {
      repository: {
        owner: "HarshPanchal01",
        name: "Web-Dev-Final-Project",
      },
    },
  },

  // ==================================================
  // 05. VRAI Compassionate Care
  // ==================================================
  {
    id: "vrai-compassionate-care",
    title: "VRAI Compassionate Care",
    tagline: "Immersive Healthcare Training",

    description:
      "A virtual reality healthcare training application focused on doctor-patient communication, compassionate care, and informed consent.",

    overview:
      "VRAI Compassionate Care is a collaborative virtual reality project developed to explore immersive healthcare education. The application provides interactive training scenarios that allow users to practice healthcare communication and informed consent in a simulated environment.",

    categories: ["virtual-reality"],
    status: "completed",
    type: "team",
    icon: "headset",

    completionDate: "2025-08",

    featured: true,
    featuredOrder: 5,

    technologies: [
      "Unity",
      "C#",
      "Virtual Reality",
      "Interactive Simulation",
      "Usability Testing",
    ],

    role: "Research Assistant and Team Developer",
    teamSize: 5,

    contributions: [
      "Collaborated on the development of immersive healthcare training scenarios.",
      "Contributed to interactive simulation development using Unity and C#.",
      "Participated in refining interface elements and navigation.",
      "Incorporated stakeholder feedback into usability improvements.",
      "Supported collaborative development, testing, and technical documentation.",
    ],

    features: [
      {
        title: "Healthcare Training Scenarios",
        description:
          "Two immersive scenarios focused on healthcare communication and informed consent.",
        status: "implemented",
      },
      {
        title: "Interactive Simulations",
        description:
          "Virtual environments supporting practical communication exercises.",
        status: "implemented",
      },
      {
        title: "Immersive User Interface",
        description:
          "Interface and navigation elements designed for virtual reality interaction.",
        status: "implemented",
      },
    ],

    metrics: [
      {
        label: "Training Scenarios",
        value: "2",
      },
      {
        label: "Team Members",
        value: "5",
      },
      {
        label: "Usability Refinement Areas",
        value: "3",
      },
    ],

    challenges: [
      "Translating healthcare training requirements into immersive interactions.",
      "Designing intuitive navigation within a virtual environment.",
      "Incorporating stakeholder feedback into technical improvements.",
    ],

    outcomes: [
      "Contributed to an immersive healthcare education application.",
      "Supported refinements across simulations, interface design, and navigation.",
      "Gained practical experience in collaborative virtual reality research.",
    ],

    screenshots: [],

    links: {
      repository: {
        owner: "alvarojuq",
        name: "VRAICompassionateCare",
      },
    },
  },

  // ==================================================
  // 06. Verge
  // ==================================================
  {
    id: "verge",
    title: "Verge",
    tagline: "Productivity and Task Management Platform",

    description:
      "A modern productivity platform centralizing task management, authentication, analytics, and organizational workflows.",

    overview:
      "Verge is a collaborative web application designed to simplify personal productivity and task organization. The platform combines multiple productivity workflows within a modular React and TypeScript architecture supported by Firebase and React Query.",

    categories: ["web"],
    status: "completed",
    type: "team",
    icon: "dashboard",

    completionDate: "2025-11",

    featured: false,

    technologies: [
      "React",
      "TypeScript",
      "Firebase",
      "React Query",
      "Web Development",
    ],

    role: "Team Developer",

    contributions: [
      "Contributed to a productivity platform containing more than ten features.",
      "Worked within a modular component-based frontend architecture.",
      "Collaborated on integrating task management, authentication, and analytics workflows.",
      "Supported the development of reusable interface components.",
    ],

    features: [
      {
        title: "Task Management",
        description:
          "Centralized organization and management of productivity tasks.",
        status: "implemented",
      },
      {
        title: "Authentication",
        description:
          "User authentication supporting personalized application access.",
        status: "implemented",
      },
      {
        title: "Productivity Analytics",
        description:
          "Visualization of productivity information and progress.",
        status: "implemented",
      },
    ],

    metrics: [
      {
        label: "Platform Features",
        value: "10+",
      },
      {
        label: "Reusable Components",
        value: "22+",
      },
      {
        label: "Feature Modules",
        value: "15+",
      },
      {
        label: "Centralized Workflows",
        value: "3",
      },
    ],

    challenges: [
      "Maintaining consistency across multiple application features.",
      "Organizing reusable components within a collaborative codebase.",
      "Coordinating application state and backend data.",
    ],

    outcomes: [
      "Contributed to a centralized productivity management platform.",
      "Supported modular development and reusable interface architecture.",
      "Combined multiple productivity workflows within one application.",
    ],

    screenshots: [],

    links: {
      repository: {
        owner: "tasmimabrar",
        name: "Verge",
      },
    },
  },

  // ==================================================
  // 07. Real-Time Group Chat
  // ==================================================
  {
    id: "real-time-group-chat",
    title: "Real-Time Group Chat",
    tagline: "Java Client-Server Communication",

    description:
      "A Java-based client-server messaging application supporting real-time communication, private messaging, presence tracking, and message reactions.",

    overview:
      "Real-Time Group Chat is a collaborative desktop application exploring networking fundamentals and client-server architecture. The application combines Java networking with an interactive Swing interface to provide real-time communication between connected users.",

    categories: ["cloud-systems", "desktop"],
    status: "completed",
    type: "team",
    icon: "messages",

    completionDate: "2025-04",

    featured: false,

    technologies: [
      "Java",
      "Java Swing",
      "Socket Programming",
      "TCP/IP",
      "Client-Server Architecture",
    ],

    role: "Team Developer",

    contributions: [
      "Contributed to the development of a Java client-server communication application.",
      "Implemented message reaction functionality.",
      "Developed interactive Swing interface components.",
      "Supported executable JAR packaging for application distribution.",
    ],

    features: [
      {
        title: "Real-Time Messaging",
        description:
          "Communication between connected clients through a centralized server.",
        status: "implemented",
      },
      {
        title: "Private Messaging",
        description:
          "Direct communication between individual users.",
        status: "implemented",
      },
      {
        title: "Presence Tracking",
        description:
          "Visibility of connected user availability.",
        status: "implemented",
      },
      {
        title: "Message Reactions",
        description:
          "Interactive reactions supporting richer communication.",
        status: "implemented",
      },
    ],

    metrics: [
      {
        label: "Communication Features",
        value: "4",
      },
      {
        label: "Executable Package",
        value: "1",
      },
    ],

    challenges: [
      "Coordinating communication between multiple connected clients.",
      "Integrating network communication with desktop interface components.",
      "Managing interactive application behaviour during messaging.",
    ],

    outcomes: [
      "Delivered a functional Java client-server messaging application.",
      "Supported interactive communication through a desktop interface.",
      "Packaged the application as an executable JAR.",
    ],

    screenshots: [],

    links: {
      repository: {
        owner: "Saad-2022",
        name: "real-time-chat-java",
      },
    },
  },

  // ==================================================
  // 08. Restaurant Catalog
  // ==================================================
  {
    id: "restaurant-catalog",
    title: "Restaurant Catalog",
    tagline: "Desktop Catalog and Management System",

    description:
      "A searchable desktop restaurant catalog featuring authentication, administrative access, persistent data storage, and software testing.",

    overview:
      "Restaurant Catalog is a collaborative Java desktop application focused on searchable data management and software quality assurance. The project combines JavaFX interface development with persistent CSV-based data storage and structured testing practices.",

    categories: ["desktop", "qa-testing"],
    status: "completed",
    type: "team",
    icon: "database",

    completionDate: "2025-04",

    featured: false,

    technologies: [
      "Java",
      "JavaFX",
      "JUnit",
      "CSV",
      "Software Testing",
    ],

    role: "Team Developer",
    teamSize: 5,

    contributions: [
      "Collaborated within a five-member development team.",
      "Contributed to the development of a searchable restaurant catalog.",
      "Applied structured testing methodologies to validate application behaviour.",
      "Supported defect identification and validation of search and filtering workflows.",
    ],

    features: [
      {
        title: "Restaurant Search",
        description:
          "Search and filtering functionality for restaurant records.",
        status: "implemented",
      },
      {
        title: "Authentication",
        description:
          "User authentication and application access management.",
        status: "implemented",
      },
      {
        title: "Administrative Access",
        description:
          "Administrative functionality for managing catalog information.",
        status: "implemented",
      },
      {
        title: "Persistent Storage",
        description:
          "CSV-based storage supporting persistent restaurant information.",
        status: "implemented",
      },
    ],

    metrics: [
      {
        label: "Core Workflows",
        value: "4",
      },
      {
        label: "Testing Methodologies",
        value: "3",
      },
      {
        label: "Team Members",
        value: "5",
      },
    ],

    challenges: [
      "Maintaining consistency between application data and persistent storage.",
      "Validating search and filtering behaviour.",
      "Identifying defects through structured testing practices.",
    ],

    outcomes: [
      "Contributed to a functional searchable desktop catalog.",
      "Validated application workflows through multiple testing methodologies.",
      "Supported improvements to application reliability.",
    ],

    screenshots: [],

    links: {
      repository: {
        owner: "grgicd001",
        name: "RestaurantCatalog",
      },
    },
  },

  // ==================================================
  // 09. Banking Workflow
  // ==================================================
  {
    id: "banking-workflow",
    title: "Banking Workflow",
    tagline: "Financial Transaction Quality Assurance",

    description:
      "A software quality assurance project focused on validating financial transaction workflows, invalid inputs, transaction limits, and edge cases.",

    overview:
      "Banking Workflow explores software testing principles within a financial transaction environment. The project focuses on validating expected system behaviour, identifying potential processing errors, and examining reliability across normal and exceptional transaction scenarios.",

    categories: ["data-fintech", "qa-testing"],
    status: "completed",
    type: "team",
    icon: "bank",

    completionDate: "2026-02",

    featured: false,

    technologies: [
      "Python",
      "Software Quality Assurance",
      "Functional Testing",
      "Edge-Case Testing",
      "Data Validation",
    ],

    role: "Team Developer",

    contributions: [
      "Contributed to validating three core financial operations.",
      "Developed and evaluated test scenarios covering transaction behaviour.",
      "Examined invalid inputs, transaction limits, and edge cases.",
      "Supported identification of potential financial processing errors.",
    ],

    features: [
      {
        title: "Transaction Validation",
        description:
          "Verification of expected financial transaction behaviour.",
        status: "implemented",
      },
      {
        title: "Input Validation",
        description:
          "Evaluation of invalid inputs and exceptional conditions.",
        status: "implemented",
      },
      {
        title: "Edge-Case Testing",
        description:
          "Testing of transaction limits and boundary conditions.",
        status: "implemented",
      },
    ],

    metrics: [
      {
        label: "Financial Operations",
        value: "3",
      },
      {
        label: "Test Scenarios",
        value: "8+",
      },
      {
        label: "Testing Categories",
        value: "3",
      },
    ],

    challenges: [
      "Identifying meaningful transaction boundary conditions.",
      "Evaluating system behaviour under invalid inputs.",
      "Maintaining consistency across financial validation scenarios.",
    ],

    outcomes: [
      "Validated core financial transaction workflows.",
      "Identified potential transaction processing errors.",
      "Strengthened practical software quality assurance skills.",
    ],

    screenshots: [],

    links: {
      repository: {
        owner: "Asjad-Ansari20",
        name: "CSCI3060U",
      },
    },
  },

  // ==================================================
  // 10. HabitQuest
  // ==================================================
  {
    id: "habitquest",
    title: "HabitQuest",
    tagline: "Mobile Habit Tracking Application",

    description:
      "A Flutter-based mobile application supporting habit tracking, persistent user preferences, and automated reminders.",

    overview:
      "HabitQuest is a collaborative mobile application designed to support personal habit management. The project explores mobile application development through interactive tracking features, persistent preferences, automated notifications, and usability testing.",

    categories: ["mobile"],
    status: "completed",
    type: "team",
    icon: "smartphone",

    completionDate: "2026-10",

    featured: false,

    technologies: [
      "Flutter",
      "Dart",
      "Android",
      "Mobile Development",
      "Local Storage",
      "Notifications",
    ],

    role: "Team Developer",

    contributions: [
      "Contributed to the development of a mobile habit tracking application.",
      "Collaborated on habit management and persistent preference functionality.",
      "Supported application notification and reminder workflows.",
      "Participated in usability testing and identification of improvements.",
    ],

    features: [
      {
        title: "Habit Tracking",
        description:
          "Interactive functionality for managing and tracking personal habits.",
        status: "implemented",
      },
      {
        title: "Persistent Preferences",
        description:
          "Storage of user preferences between application sessions.",
        status: "implemented",
      },
      {
        title: "Automated Notifications",
        description:
          "Reminder functionality supporting consistent habit tracking.",
        status: "implemented",
      },
    ],

    metrics: [
      {
        label: "Core Features",
        value: "3",
      },
      {
        label: "Test Participants",
        value: "4",
      },
    ],

    challenges: [
      "Maintaining persistent application preferences.",
      "Integrating mobile notification functionality.",
      "Designing intuitive mobile habit management interactions.",
    ],

    outcomes: [
      "Contributed to a functional mobile habit tracking application.",
      "Validated habit tracking behaviour through participant testing.",
      "Identified opportunities for usability improvements.",
    ],

    screenshots: [],

    links: {
      repository: {
        owner: "Majafarii",
        name: "Mobile-Devices-HabitQuest",
      },
    },
  },
];

// Featured projects ordered by their configured priority.
export const featuredProjects = projects
  .filter((project) => project.featured)
  .sort(
    (a, b) =>
      (a.featuredOrder ?? Number.MAX_SAFE_INTEGER) -
      (b.featuredOrder ?? Number.MAX_SAFE_INTEGER),
  );

// Dynamic project statistics.
export const projectStatistics = {
  total: projects.length,

  featured: featuredProjects.length,

  completed: projects.filter(
    (project) => project.status === "completed",
  ).length,

  inDevelopment: projects.filter(
    (project) => project.status === "in-development",
  ).length,

  individual: projects.filter(
    (project) => project.type === "individual",
  ).length,

  team: projects.filter(
    (project) => project.type === "team",
  ).length,
};
