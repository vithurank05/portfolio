
# Vithuran Kankatharan | Developer Portfolio

A modern, responsive personal developer portfolio built with React, TypeScript, Vite and Tailwind CSS.

This website showcases my education, work experience, software development projects, technical skills and professional background as a Computer Science student at Ontario Tech University.

## About the Project

The purpose of this portfolio is to create a professional and interactive platform that demonstrates my technical abilities, software engineering practices and personal development as an aspiring software developer.

The website is being developed incrementally, with each development phase documented, tested and committed to GitHub.

## Technology Stack

| Technology | Purpose |
| --- | --- |
| React | Component-based user interface development |
| TypeScript | Type-safe application development |
| Vite | Development server and production build tooling |
| Tailwind CSS | Responsive styling and design system |
| Framer Motion | Animations and interactive transitions |
| Lucide React | General user interface icons |
| React Icons | Social media and brand icons |
| Inter | Primary website typography |
| JetBrains Mono | Technical and monospace typography |
| Oxlint | Code quality and linting |
| Git | Version control |
| GitHub | Source code hosting and project management |
| GitHub API | Planned dynamic project integration |
| Vercel | Planned production deployment |

## Implemented Features

### Design System

- Premium professional and minimalist design
- Custom light and dark colour palettes
- Centralized CSS design tokens
- Inter and JetBrains Mono typography
- Consistent spacing, colours and component styling
- Smooth theme transitions

### Theme Management

- Light mode
- Dark mode
- Automatic system theme detection
- Persistent theme preferences using localStorage
- Real-time system appearance detection
- Theme initialization to prevent unwanted flashing
- Reusable theme selector component

### Navigation

- Sticky navigation bar
- Responsive desktop and mobile layouts
- Animated mobile navigation menu
- Dynamic active-section highlighting
- Smooth scrolling between sections
- Viewport-based section detection
- Optimized scroll handling using requestAnimationFrame
- Automatic mobile menu dismissal
- Keyboard and Escape key support

### Hero Section

- Professional personal introduction
- Dynamic availability indicator
- Responsive typography
- Staggered entrance animations
- Animated gradient background
- Subtle decorative grid pattern
- Interactive call-to-action buttons
- GitHub, LinkedIn and email integration
- Recognizable social media brand icons
- Animated social link interactions
- Scroll-to-explore navigation

### Accessibility

- Semantic HTML structure
- Accessible navigation labels
- Keyboard navigation support
- Visible keyboard focus indicators
- Skip-to-main-content link
- Reduced-motion support
- Descriptive social link labels
- Responsive layouts across multiple screen sizes

### Software Engineering Practices

- Modular component architecture
- Reusable React components
- Custom React hooks
- React Context for global theme management
- Centralized profile and navigation data
- TypeScript interfaces and type definitions
- Separation of concerns
- Production build verification
- Code quality and linting checks
- Incremental GitHub development checkpoints

## Portfolio Sections

| Section | Description | Status |
| --- | --- | --- |
| About Me | Personal introduction and professional background | In Progress |
| Education | Academic background and relevant coursework | Planned |
| Work Experience | Professional experience and responsibilities | Planned |
| GitHub Projects | Software development projects and repositories | Planned |
| Technical Skills | Programming languages, frameworks and tools | Planned |
| Contact | Professional contact information and social links | Planned |

## Project Structure

```text
portfolio/
├── public/
│   └── favicon.svg
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── HeroBackground.tsx
│   │   ├── MobileMenu.tsx
│   │   ├── Navbar.tsx
│   │   ├── SocialLinks.tsx
│   │   └── ThemeToggle.tsx
│   │
│   ├── context/
│   │   ├── ThemeContext.ts
│   │   └── ThemeProvider.tsx
│   │
│   ├── data/
│   │   ├── navigation.ts
│   │   └── profile.ts
│   │
│   ├── hooks/
│   │   ├── useActiveSection.ts
│   │   └── useTheme.ts
│   │
│   ├── sections/
│   │   └── Hero.tsx
│   │
│   ├── services/
│   │
│   ├── types/
│   │   ├── navigation.ts
│   │   └── theme.ts
│   │
│   ├── utils/
│   │
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```

Some directories are reserved for upcoming development phases.

## Getting Started

### Prerequisites

Ensure the following tools are installed:

- Node.js 24
- npm
- Git

Visual Studio Code is recommended for development.

### Installation

Clone the repository:

```bash
git clone https://github.com/vithurank05/portfolio.git
```

Navigate to the project directory:

```bash
cd portfolio
```

Install the project dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

## Available Commands

| Command | Description |
| --- | --- |
| `npm install` | Install project dependencies |
| `npm run dev` | Start the local development server |
| `npm run build` | Compile TypeScript and create a production build |
| `npm run lint` | Run code quality and linting checks |
| `npm run preview` | Preview the production build locally |

## Responsive Design

The portfolio is designed to support mobile, tablet, laptop and desktop devices.

The following viewport sizes have been manually tested during development:

| Device Category | Resolution |
| --- | --- |
| Small Mobile | 320 × 568 |
| Mobile | 375 × 812 |
| Large Mobile | 430 × 932 |
| Tablet | 768 × 1024 |
| Small Laptop | 1024 × 768 |
| Desktop | 1440 × 900 |

## Development Roadmap

- [x] Phase 0 — Development Environment Setup
- [x] Phase 1 — Project Foundation
- [x] Phase 2 — Premium Professional Design
- [ ] Phase 3 — About Me, Education and Work Experience
- [ ] Phase 4 — GitHub Project Integration
- [ ] Phase 5 — Technical Skills and Contact
- [ ] Phase 6 — Optimization and Final Polish
- [ ] Phase 7 — Production Deployment

### Phase 0 — Development Environment Setup

- [x] Configure macOS development environment
- [x] Install Visual Studio Code
- [x] Install Xcode Command Line Tools
- [x] Install and configure Homebrew
- [x] Install Node.js and npm
- [x] Configure Git
- [x] Install and authenticate GitHub CLI
- [x] Configure development extensions

### Phase 1 — Project Foundation

- [x] Initialize React and TypeScript using Vite
- [x] Configure Tailwind CSS
- [x] Install animation and icon libraries
- [x] Establish modular project architecture
- [x] Configure website metadata and favicon
- [x] Configure Git ignore rules
- [x] Verify production build and linting
- [x] Create GitHub repository
- [x] Commit and upload project foundation

### Phase 2 — Premium Professional Design

- [x] Establish visual design system
- [x] Configure typography and global styling
- [x] Implement React Theme Context and Provider
- [x] Implement persistent theme preferences
- [x] Prevent theme initialization flashing
- [x] Create reusable theme selector
- [x] Build professional navigation bar
- [x] Implement responsive mobile navigation
- [x] Create centralized profile configuration
- [x] Build animated hero background
- [x] Create reusable social links component
- [x] Implement animated hero section
- [x] Integrate GitHub, LinkedIn and email links
- [x] Implement professional brand icons
- [x] Optimize active-section detection
- [x] Perform responsive functionality testing
- [x] Implement accessibility improvements

### Phase 3 — About Me, Education and Work Experience

- [ ] Create detailed About Me section
- [ ] Build education section
- [ ] Display academic background
- [ ] Implement work experience timeline
- [ ] Create reusable section components
- [ ] Implement responsive content layouts

### Phase 4 — GitHub Project Integration

- [ ] Configure GitHub API integration
- [ ] Retrieve selected public repositories
- [ ] Build interactive project cards
- [ ] Display project descriptions and technologies
- [ ] Add repository and project links
- [ ] Implement loading and error states
- [ ] Implement project filtering
- [ ] Optimize API requests and caching

### Phase 5 — Technical Skills and Contact

- [ ] Create categorized technical skills section
- [ ] Display programming languages and frameworks
- [ ] Build professional contact section
- [ ] Add downloadable resume
- [ ] Create permanent website footer
- [ ] Verify professional contact links

### Phase 6 — Optimization and Final Polish

- [ ] Refine website animations
- [ ] Optimize application performance
- [ ] Conduct additional accessibility testing
- [ ] Improve search engine optimization
- [ ] Optimize production assets
- [ ] Perform cross-browser testing
- [ ] Complete final responsive testing
- [ ] Review and refactor source code

### Phase 7 — Production Deployment

- [ ] Configure Vercel deployment
- [ ] Connect GitHub repository
- [ ] Deploy production website
- [ ] Configure continuous deployment
- [ ] Verify production functionality
- [ ] Update repository documentation with live website URL

## Development Workflow

Each development phase follows a structured workflow:

1. Plan and design the required features.
2. Implement modular and reusable components.
3. Test functionality in the local development environment.
4. Verify responsive behaviour and accessibility.
5. Run production build and linting checks.
6. Update project documentation.
7. Commit changes using descriptive Git commit messages.
8. Push completed development checkpoints to GitHub.

## Future Enhancements

- Dynamic GitHub repository integration
- Interactive software project showcases
- Project filtering by technology
- Professional work experience timeline
- Categorized technical skills
- Downloadable resume
- Dedicated contact section
- Search engine optimization
- Production deployment
- Additional accessibility and performance improvements

## Author

**Vithuran Kankatharan**

Computer Science Student | Aspiring Software Developer

Ontario Tech University

- GitHub: [vithurank05](https://github.com/vithurank05)
- LinkedIn: [Vithuran Kankatharan](https://www.linkedin.com/in/vithuran-kankatharan-2b046a21b/)
- Email: [vithuran.kankatharan@ontariotechu.net](mailto:vithuran.kankatharan@ontariotechu.net)

## Project Status

**Actively in Development**

The project foundation and premium professional design are implemented. Upcoming development phases will focus on portfolio content, GitHub integration, technical skills, performance optimization and production deployment.

This repository will continue to be updated as new development phases are completed.

---

Designed and developed by Vithuran Kankatharan.
