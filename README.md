
# Vithuran Kankatharan | Computer Science Portfolio

A modern, responsive personal portfolio showcasing my academic background, professional experience, technical projects, skills, and interests across computer science and technology.

Built with an emphasis on modular architecture, accessibility, responsive design, maintainability, reliable API integration, and an engaging user experience.

![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?logo=framer&logoColor=white)
![GitHub API](https://img.shields.io/badge/GitHub_API-181717?logo=github&logoColor=white)
![Status](https://img.shields.io/badge/Status-In_Development-blue)
![Phase](https://img.shields.io/badge/Phase-4-blue)
![Projects](https://img.shields.io/badge/Portfolio_Projects-10-success)

---

## Table of Contents

- [Overview](#overview)
- [Project Objectives](#project-objectives)
- [Features](#features)
- [Portfolio Sections](#portfolio-sections)
- [Project Showcase](#project-showcase)
- [Technology Stack](#technology-stack)
- [Design System](#design-system)
- [Application Architecture](#application-architecture)
- [GitHub API Integration](#github-api-integration)
- [Caching Architecture](#caching-architecture)
- [Error Handling and Reliability](#error-handling-and-reliability)
- [Animation System](#animation-system)
- [Responsive Design](#responsive-design)
- [Accessibility](#accessibility)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Testing and Quality Assurance](#testing-and-quality-assurance)
- [Development Roadmap](#development-roadmap)
- [Development Workflow](#development-workflow)
- [Known Limitations](#known-limitations)
- [Future Enhancements](#future-enhancements)
- [Author](#author)
- [Project Status](#project-status)

---

## Overview

This portfolio provides a comprehensive representation of my journey as a Computer Science student at Ontario Tech University.

It serves as a centralized platform for presenting my academic achievements, professional experiences, technical projects, technology interests, and professional development.

The application is being developed incrementally using a structured, phase-based software development approach.

Rather than focusing exclusively on software development, the portfolio reflects my broader interests across:

- Software development and computer systems
- Cloud computing and infrastructure
- Data analytics and intelligent systems
- Computer networking and cybersecurity
- Mobile application development
- Game development and virtual reality
- Software quality assurance
- Emerging technologies

The portfolio combines curated professional content with dynamic GitHub repository metadata, interactive filtering, responsive components, and a reusable animation system.

---

## Project Objectives

- Establish a professional online presence.
- Showcase academic and professional experiences.
- Present technical projects and practical achievements.
- Demonstrate modern frontend development practices.
- Build a responsive and accessible user interface.
- Implement reusable and maintainable components.
- Integrate external API services.
- Implement reliable client-side caching.
- Handle API failures gracefully.
- Support continuous updates and future expansion.
- Deploy a publicly accessible portfolio website.

---

## Features

### Premium User Interface

- Modern, minimalist visual design
- Consistent typography and spacing
- Responsive section layouts
- Reusable interface components
- Professional visual hierarchy
- Interactive cards and hover effects
- Subtle background effects
- Centralized design tokens

### Theme Management

- Light mode
- Dark mode
- System theme detection
- Persistent theme preferences using localStorage
- Automatic response to system theme changes
- Smooth colour transitions
- Initial theme loading designed to minimize flashing

### Responsive Navigation

- Sticky navigation bar
- Desktop navigation links
- Mobile navigation menu
- Active section tracking
- Smooth section navigation
- Accessible keyboard interactions
- Escape-key support for mobile navigation
- Skip-to-content functionality

### Hero Section

- Professional introduction
- Computer Science student identity
- Current opportunity availability
- GitHub profile link
- LinkedIn profile link
- Email contact link
- Project and contact navigation buttons
- Animated entrance sequence
- Decorative background effects

### About Me Section

- Professional biography
- Four technical interest categories
- Interactive interest cards
- Dynamic portfolio project count
- Expected graduation information
- Available work-term statistics
- Responsive content layout
- Scroll-triggered animations

### Education Section

- University and degree information
- Academic timeline
- Expected graduation year
- Education status
- Academic foundation overview
- Areas of study
- University website link
- Animated education cards

### Interactive Experience Section

- Seven experience entries
- Professional, volunteer, and extracurricular experiences
- Interactive category filtering
- Dynamic experience counts
- Expandable experience cards
- Featured experience highlighting
- Responsibilities and skills
- Employment and participation dates
- Current experience indicators
- Animated timeline transitions

### Interactive Projects Section

- Ten curated technical projects
- Five featured projects
- Interactive featured project carousel
- Eight technical project categories
- All Projects filter
- Dynamic category counts
- Animated project filtering
- Responsive project gallery
- Reusable project cards
- Project status indicators
- Individual and team project labels
- Technology tags
- Project metrics
- GitHub repository links
- Dynamic repository metadata
- Loading skeletons
- Empty-state handling
- Project visual placeholders
- Detailed project modals

### Detailed Project Views

Project detail modals provide additional information about each technical project, including:

- Project overview
- Project development status
- Project type
- Development timeline
- Team size where available
- Individual role and contributions
- Technical features
- Implemented and planned functionality
- Technology stack
- Project metrics
- Technical challenges
- Project outcomes
- Screenshot support
- Repository metadata
- External project links where available

The modal system includes keyboard navigation, focus management, background scroll locking, Escape-key support, and responsive layouts.

### GitHub Integration

- Public GitHub REST API integration
- Repository metadata retrieval
- Repository star counts
- Repository fork counts
- Primary repository language
- Typed API responses
- Runtime response validation
- Request timeout handling
- Controlled request concurrency
- Request deduplication
- Repository-specific error handling
- Global rate-limit protection
- Cached metadata fallback

### Client-Side Caching

- One-hour fresh metadata cache
- Seven-day maximum stale metadata age
- Persistent localStorage caching
- In-memory fallback
- Structured API error persistence
- Repository-specific request cooldowns
- Global rate-limit cooldown
- Invalid cache entry handling
- Unavailable repository metadata removal
- Cache statistics utilities

### Animation System

- Reusable scroll-triggered reveal animations
- Sequential child animations
- Configurable animation timing
- Interactive hover effects
- Animated experience filtering
- Expandable content transitions
- Featured project transitions
- Animated project gallery filtering
- Project modal entrance animations
- Shared project animation configuration
- Touch-aware hover interactions
- Reduced-motion support
- Once-per-mount scroll reveals

---

## Portfolio Sections

| Section | Description | Status |
|---|---|---|
| Hero | Professional introduction and social links | Implemented |
| About Me | Biography, interests, and statistics | Implemented |
| Education | Academic background and areas of study | Implemented |
| Experience | Interactive professional experience timeline | Implemented |
| Projects | Interactive technical showcase and GitHub integration | Implemented |
| Technical Skills | Categorized technical competencies | Planned |
| Contact | Dedicated professional contact section | Planned |

### About Me

The About Me section provides an overview of my background, interests, and motivation for pursuing computer science.

Technical interests are organized into four categories:

1. Software & Systems
2. Cloud & Infrastructure
3. Data & Intelligence
4. Networking & Security

The section also presents portfolio statistics relating to project count, expected graduation, and available work terms.

The project count is derived from the centralized project dataset rather than maintained as a separate hardcoded value.

### Education

The Education section highlights my academic journey at Ontario Tech University.

Academic areas include:

- Software Development
- Data Structures & Algorithms
- Computer Networks
- Database Systems
- Software Quality Assurance
- Web & Mobile Development
- Computer Science Theory

### Experience

The Experience section presents professional and extracurricular involvement through an interactive timeline.

Visitors can filter experiences using four categories:

| Category | Entries |
|---|---:|
| All Experiences | 7 |
| Work | 4 |
| Volunteer | 1 |
| Clubs | 2 |

Experience cards support expandable details, responsibilities, relevant skills, date ranges, and featured experience indicators.

### Projects

The Projects section combines curated project descriptions with available GitHub repository metadata.

Visitors can browse featured projects, filter the complete project collection by technical category, and open detailed project views without leaving the portfolio.

Curated project information remains available independently of GitHub API availability.

---

## Project Showcase

The portfolio currently contains ten technical projects spanning multiple areas of computer science.

### Project Statistics

| Metric | Count |
|---|---:|
| Total Projects | 10 |
| Featured Projects | 5 |
| Completed Projects | 8 |
| Projects in Development | 2 |
| Individual Projects | 3 |
| Team Projects | 7 |
| Technical Categories | 8 |

### Featured Projects

| Project | Focus | Status |
|---|---|---|
| CloudForge | Cloud infrastructure management | In Development |
| WealthHelpOS | Financial intelligence platform | In Development |
| Campus Café | Game development and behavioural AI | Completed |
| World News Sentiment Map | Global news analytics and visualization | Completed |
| VRAI Compassionate Care | Immersive healthcare training | Completed |

### Complete Project Collection

| Project | Technical Area | Status |
|---|---|---|
| CloudForge | Cloud Infrastructure | In Development |
| WealthHelpOS | Financial Technology | In Development |
| Campus Café | Game Development | Completed |
| World News Sentiment Map | Data Visualization | Completed |
| VRAI Compassionate Care | Virtual Reality | Completed |
| Verge | Web Development | Completed |
| Real-Time Group Chat | Networking | Completed |
| Restaurant Catalog | Desktop Development | Completed |
| Banking Workflow | Software Quality Assurance | Completed |
| HabitQuest | Mobile Development | Completed |

### Project Categories

Projects can belong to multiple technical categories.

| Category | Projects |
|---|---:|
| All Projects | 10 |
| Cloud & Systems | 2 |
| Data & FinTech | 3 |
| Web Development | 4 |
| Mobile Development | 1 |
| QA & Testing | 2 |
| Virtual Reality | 1 |
| Desktop Development | 3 |
| Game Development | 1 |

Category counts are derived dynamically from the project dataset.

Because projects may belong to multiple categories, individual category counts can exceed the total number of unique projects when combined.

### Featured Project Carousel

The featured project carousel provides a dedicated presentation of selected technical projects.

Features include:

- Previous and next navigation
- Circular navigation between featured projects
- Direct project selection indicators
- Current project position
- Animated project transitions
- Keyboard-accessible navigation
- Reduced-motion support
- Detailed project views

The carousel is manually controlled rather than automatically rotating.

### Project Development Status

The project data model supports four development statuses:

| Status | Description |
|---|---|
| Completed | Project implementation is complete |
| In Development | Project is actively being developed |
| Planned | Project has not entered active implementation |
| Archived | Project is no longer actively maintained |

CloudForge and WealthHelpOS are ongoing development projects.

Implemented features are distinguished from functionality that is currently being developed or planned.

### Project Visuals

Project cards support custom screenshots and technology-themed visual placeholders.

When a screenshot is unavailable or fails to load, a visual fallback can be displayed.

The screenshot presentation system has been implemented. Actual project screenshots and demonstration assets will be added as they become available.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Component-based user interface |
| TypeScript | Static typing and maintainability |
| Vite | Development server and production build tooling |
| Tailwind CSS | Utility-first styling |
| Framer Motion | Animations and transitions |
| Lucide React | Interface icons |
| React Icons | Brand and social media icons |
| Inter | Primary interface typography |
| JetBrains Mono | Technical typography |
| React Context API | Global theme management |
| React Hooks | State management and reusable application logic |
| Fetch API | External API communication |
| AbortController | Request cancellation and timeout handling |
| GitHub REST API | Dynamic repository metadata |
| localStorage | Theme preferences and persistent caching |
| Native HTML Dialog | Project detail modals |
| Oxlint | Static code analysis |
| Git | Version control |
| GitHub | Source code hosting |
| Vercel | Planned public deployment |

---

## Design System

The portfolio follows a premium professional design approach with consistent colours, typography, spacing, and component styling.

### Colour Palette

| Design Token | Light Mode | Dark Mode |
|---|---|---|
| Background | `#FFFFFF` | `#111827` |
| Surface | `#F8FAFC` | `#1F2937` |
| Foreground | `#0F172A` | `#F9FAFB` |
| Muted | `#475569` | `#9CA3AF` |
| Accent | `#2563EB` | `#60A5FA` |
| Accent Hover | `#1D4ED8` | `#93C5FD` |
| Border | `#E2E8F0` | `#374151` |

### Typography

- **Inter:** Primary interface typography.
- **JetBrains Mono:** Technical labels, statistics, dates, and section numbering.

### Design Principles

- Consistency
- Readability
- Accessibility
- Responsive layouts
- Clear visual hierarchy
- Minimal visual clutter
- Purposeful animations
- Reusable component styling

Theme colours are centralized using CSS custom properties and integrated with Tailwind CSS.

---

## Application Architecture

The application follows a modular, component-based architecture that separates presentation, application data, shared state, external services, and reusable functionality.

```text
Application
│
├── Theme Provider
│   ├── Theme Context
│   ├── Theme Preferences
│   └── System Theme Detection
│
├── Navigation
│   ├── Desktop Navigation
│   ├── Mobile Navigation
│   ├── Active Section Tracking
│   └── Theme Toggle
│
├── Main Content
│   ├── Hero
│   ├── About Me
│   ├── Education
│   ├── Experience
│   ├── Projects
│   ├── Technical Skills (Planned)
│   └── Contact (Planned)
│
├── GitHub Integration
│   ├── GitHub API Service
│   ├── Repository Data Types
│   ├── Request Management Hook
│   ├── Repository Metadata Cache
│   ├── Failure Cache
│   └── Rate-Limit Protection
│
├── Shared Components
│   ├── SectionContainer
│   ├── SectionHeading
│   ├── Reveal
│   ├── StaggerContainer
│   └── StaggerItem
│
└── Footer
```

### Separation of Concerns

| Layer | Responsibility |
|---|---|
| Components | Reusable interface elements |
| Sections | Portfolio page sections |
| Data | Centralized portfolio content |
| Context | Shared application state |
| Hooks | Reusable application logic |
| Types | TypeScript definitions |
| Services | External API communication |
| Utilities | Caching, filtering, and animation helpers |

### Centralized Data Management

Portfolio content is maintained separately from presentation components.

```text
src/data/
├── about.ts
├── education.ts
├── experience.ts
├── navigation.ts
├── profile.ts
└── projects.ts
```

This structure improves maintainability and allows portfolio information to be updated without modifying the underlying presentation logic.

### Experience Architecture

```text
Experience
│
├── SectionContainer
├── SectionHeading
│
├── ExperienceFilter
│   ├── Category Selection
│   └── Dynamic Results Count
│
└── ExperienceTimeline
    ├── Timeline Markers
    ├── Layout Animations
    └── ExperienceCard
        ├── Organization Information
        ├── Role and Dates
        ├── Featured Indicator
        ├── Responsibilities
        ├── Relevant Skills
        └── Expandable Details
```

Experience filtering is managed through React state, while Framer Motion handles layout and content transitions.

### Projects Architecture

```text
Projects
│
├── SectionContainer
├── SectionHeading
│
├── FeaturedProjects
│   ├── Carousel Navigation
│   ├── Project Indicators
│   └── FeaturedProject
│       ├── ProjectVisual
│       ├── ProjectStatus
│       ├── ProjectMetrics
│       ├── ProjectTechnologyTags
│       └── ProjectRepositoryStats
│
├── ProjectFilter
│   ├── Category Selection
│   ├── Category Counts
│   └── Reset Filter
│
├── ProjectGrid
│   ├── Dynamic Results Count
│   ├── Empty State
│   └── ProjectCard
│       ├── ProjectVisual
│       ├── ProjectStatus
│       ├── ProjectTechnologyTags
│       └── ProjectRepositoryStats
│
└── ProjectModal
    └── ProjectDetails
        ├── ProjectVisual
        ├── Project Overview
        ├── Role and Contributions
        ├── ProjectFeatureList
        ├── ProjectMetrics
        ├── ProjectTechnologyTags
        ├── Challenges and Outcomes
        ├── ProjectScreenshots
        └── Project Links
```

### Project Data Architecture

The centralized project data model supports:

- Unique project identifiers
- Project titles and descriptions
- Project overviews
- Multiple technical categories
- Development status
- Individual or team classification
- Development dates
- Featured project ordering
- Technology stacks
- Individual contributions
- Feature implementation status
- Project metrics
- Challenges and outcomes
- Screenshot references
- Repository and external links

TypeScript interfaces maintain consistency across project data, presentation components, filtering utilities, and API enrichment.

---

## GitHub API Integration

The portfolio integrates with the public GitHub REST API to retrieve repository metadata.

### API Configuration

| Configuration | Value |
|---|---|
| API Base URL | `https://api.github.com` |
| API Version | `2022-11-28` |
| Request Timeout | 10 seconds |
| Maximum Concurrent Requests | 3 |
| Authentication | Public unauthenticated requests |
| Request Method | GET |

The application does not require a GitHub personal access token for its current public repository integration.

No GitHub credentials are embedded in the frontend.

### Repository Metadata

The API service retrieves and normalizes available repository information, including:

- Repository name
- Repository owner
- Repository URL
- Description
- Homepage
- Primary programming language
- Star count
- Fork count
- Open issue count
- Creation date
- Last update date
- Last push date
- Default branch
- Repository topics
- Archive status
- Fork status

The project interface displays selected metadata, including stars, forks, and primary language.

Additional normalized fields remain available for future interface enhancements.

### API Service Responsibilities

The GitHub service is responsible for:

- Constructing repository API URLs
- Constructing external repository URLs
- Normalizing repository identifiers
- Performing HTTP requests
- Validating API responses
- Transforming API data into internal TypeScript models
- Handling request timeouts
- Supporting request cancellation
- Classifying HTTP errors
- Interpreting rate-limit information
- Controlling request concurrency
- Deduplicating repository requests within batches

### GitHub Request Management

The `useGitHubProjects` hook coordinates repository metadata retrieval and project enrichment.

Its responsibilities include:

- Creating initial project state
- Loading cached repository metadata
- Requesting missing or expired metadata
- Respecting repository-specific cooldowns
- Respecting global rate-limit cooldowns
- Sharing active repository requests
- Resolving live and cached results
- Collecting project-level errors
- Preventing outdated asynchronous state updates
- Preserving curated project information

### Data Flow

```text
Centralized Project Data
          │
          ▼
useGitHubProjects
          │
          ▼
Repository Cache and Cooldown Check
          │
          ├── Fresh Cache
          │       └── Return Cached Metadata
          │
          ├── Active Cooldown
          │       └── Use Eligible Cache or Curated Data
          │
          └── Metadata Requires Update
                  │
                  ▼
            GitHub API Service
                  │
                  ├── Success
                  │     └── Validate and Cache Metadata
                  │
                  └── Failure
                        └── Store Error and Apply Cooldown
                                  │
                                  ▼
                        Enriched Project Data
                                  │
                                  ▼
                        Portfolio Components
```

---

## Caching Architecture

The portfolio implements a client-side caching system to reduce unnecessary API requests and improve reliability.

### Cache Configuration

| Configuration | Duration |
|---|---|
| Fresh Metadata Cache | 1 hour |
| Maximum Stale Metadata Age | 7 days |
| Minimum Failure Cooldown | 15 minutes |
| Global Rate-Limit Cooldown | Based on retry information, with a minimum cooldown |

### Storage Keys

| localStorage Key | Purpose |
|---|---|
| `portfolio-theme` | Theme preference |
| `portfolio-github-cache-v1` | Successful repository metadata |
| `portfolio-github-failures-v2` | Structured repository failures and global cooldown |

### Fresh Cache

Repository metadata is considered fresh for one hour after being cached.

Fresh metadata can be reused without making another API request for the same repository.

### Stale Cache

After the fresh cache duration expires, the application may attempt to retrieve updated metadata.

Previously cached metadata can remain eligible as a fallback for up to seven days from its original cache timestamp.

This fallback helps preserve useful repository information when temporary network or API failures occur.

### Expired Cache

Metadata older than the maximum stale age is discarded.

Curated project descriptions remain available even when repository metadata has expired.

### In-Memory Fallback

If persistent browser storage is unavailable or contains invalid data, the application can continue using in-memory caching.

Storage failures are handled without intentionally interrupting the portfolio interface.

### Runtime Cache Validation

Cached entries are validated before use.

Validation includes:

- Repository metadata structure
- Numeric repository statistics
- Date values
- Cache timestamps
- Expiration timestamps
- Repository topic values
- Structured API error information
- Failure retry timestamps

### Cache Maintenance

The cache utility provides functions for:

- Reading repository metadata
- Saving repository metadata
- Removing repository metadata
- Retrieving repository-specific failures
- Saving structured API errors
- Checking repository cooldowns
- Checking global rate-limit cooldowns
- Clearing repository-specific failures
- Clearing GitHub cache data
- Retrieving cache statistics

---

## Error Handling and Reliability

The GitHub integration is designed to degrade gracefully when external services are unavailable.

### Supported Error Categories

| Error Code | Description |
|---|---|
| `not-found` | Repository could not be retrieved |
| `unauthorized` | Repository access was denied |
| `rate-limited` | GitHub API request limit was reached |
| `network-error` | Network or request failure |
| `unknown` | Unexpected API failure |

### Structured Failure Cache

Repository failures are stored with structured error information rather than only a retry timestamp.

Stored information includes:

- Error code
- Error message
- HTTP status where available
- Retry timestamp

This allows the application to preserve the reason for a failed request during subsequent page loads while the cooldown remains active.

### Repository Availability Handling

When a repository returns a not-found or unauthorized error:

- Cached metadata for that repository is removed.
- Repository metadata is not displayed during the known failure state.
- The repository link is hidden while the relevant error is active.
- Curated project information remains accessible.
- Additional requests respect the configured cooldown.

A not-found response does not necessarily establish whether a repository is private, deleted, renamed, or otherwise inaccessible.

### Global Rate-Limit Protection

When a rate-limit error is detected, the application records a global cooldown.

During this cooldown:

- New repository requests are deferred.
- Fresh cached metadata remains usable.
- Eligible stale metadata may remain available.
- Curated project information remains visible.

The cooldown respects available API retry information and the application's minimum failure cooldown.

### Request Deduplication

Repository requests are coordinated through shared active request management.

This reduces redundant requests during overlapping loading operations, including development scenarios involving React Strict Mode.

### Result Resolution Priority

Repository data is resolved using the following general priority:

1. Successful live repository metadata.
2. Known repository access errors.
3. Fresh cached metadata.
4. Eligible stale cached metadata.
5. Curated project information without repository metadata.

### Loading and Empty States

The interface supports:

- Repository metadata loading skeletons
- Unavailable repository metadata messages
- Empty project filter results
- Filter reset controls
- Screenshot loading failure fallbacks
- Cached repository metadata indicators

---

## Animation System

The portfolio includes a reusable animation architecture built using Framer Motion.

### Reveal Component

`Reveal.tsx` provides configurable scroll-triggered animations for individual interface elements.

Supported configuration includes:

- Animation direction
- Animation duration
- Initial delay
- Movement distance
- Viewport-triggered behaviour
- Once-per-mount animation
- Reduced-motion support

### StaggerContainer Component

`StaggerContainer.tsx` coordinates sequential animations across groups of child components.

It supports:

- Configurable stagger delays
- Initial animation delays
- Viewport detection
- Reduced-motion handling

### StaggerItem Component

`StaggerItem.tsx` defines individual child animations within a staggered animation group.

It supports:

- Configurable movement distance
- Configurable animation duration
- Fade-in transitions
- Upward movement
- Reduced-motion handling

### Project Animation Utilities

The `projectMotion.ts` utility centralizes project-specific animation settings.

| Animation Configuration | Duration |
|---|---:|
| Fast | 150 ms |
| Normal | 250 ms |
| Slow | 400 ms |
| Reduced Motion | 0 ms |

The utility also provides spring transitions and reusable animation variants for project gallery and modal interactions.

### Touch-Aware Hover Behaviour

The `useCanHover` hook detects whether the current device supports hover interactions with a fine pointer.

Project hover movement is enabled only when the device supports the intended interaction and reduced-motion preferences do not disable it.

This avoids unnecessary hover movement on typical touchscreen devices.

### Animation Integration

| Section | Animation Behaviour |
|---|---|
| Hero | Staggered entrance animations |
| Section Headings | Scroll-triggered reveal |
| Biography | Individual reveal |
| Technical Interests | Sequential card animations |
| Portfolio Statistics | Delayed reveal animations |
| Education | Staggered card entrance |
| Experience | Section and timeline reveal |
| Experience Filtering | Animated layout transitions |
| Experience Details | Expand and collapse transitions |
| Featured Projects | Carousel transitions |
| Project Cards | Pointer-aware hover movement |
| Project Filters | Animated category selection |
| Project Gallery | Entry, exit, and layout transitions |
| Project Modal | Entrance animation |

Animations are designed to enhance the user experience without unnecessarily delaying access to portfolio content.

---

## Responsive Design

The portfolio is designed to adapt to mobile, tablet, laptop, and desktop screen sizes.

### Project Gallery Layout

| Screen Width | Gallery Layout |
|---|---|
| Below 768px | 1 column |
| 768px–1279px | 2 columns |
| 1280px and above | 3 columns |

### Responsive Features

- Adaptive navigation
- Flexible section containers
- Responsive typography
- Wrapping category filters
- Adaptive project card layouts
- Responsive featured project presentation
- Scrollable project detail modals
- Touch-friendly interactive controls
- Viewport-aware modal dimensions
- Responsive technology tags
- Responsive screenshot layouts

### Phase 4 Tested Viewports

| Device Category | Viewport |
|---|---|
| Small Mobile | 320 × 568 |
| Standard Mobile | 390 × 844 |
| Large Mobile | 430 × 932 |
| Landscape Mobile | 844 × 390 |
| Tablet | 768 × 1024 |
| Large Tablet | 1024 × 768 |
| Small Laptop | 1280 × 800 |
| Laptop | 1440 × 900 |
| Desktop | 1920 × 1080 |

These viewport checks were performed through manual browser testing and device emulation.

---

## Accessibility

Accessibility considerations are incorporated throughout the development process.

### Navigation Accessibility

- Skip-to-content navigation
- Semantic navigation elements
- Keyboard-accessible links and buttons
- Visible keyboard focus indicators
- Active navigation indicators
- Escape-key support for mobile navigation

### Project Accessibility

- Keyboard-accessible carousel controls
- Accessible project filter buttons
- Selected filter indicators
- Live project result announcements
- Accessible repository links
- Descriptive screenshot alternative text
- Accessible loading-state information

### Modal Accessibility

Project detail views use the native HTML dialog element.

Implemented behaviours include:

- Modal focus management
- Keyboard focus containment
- Escape-key dismissal
- Accessible close controls
- Background scroll locking
- Focus restoration after dismissal
- Accessible dialog labelling
- Scrollable content

### Reduced-Motion Support

The application respects the user's reduced-motion preference through CSS and Framer Motion.

Project hover movement, layout animations, and modal entrance animations are reduced or disabled when appropriate.

### Accessibility Verification

Manual verification includes:

- Keyboard navigation
- Visible focus indicators
- Interactive control activation
- Modal focus containment
- Focus restoration
- Light and dark theme usability
- Reduced-motion behaviour
- Browser zoom testing at 200%

These checks establish an accessibility baseline. A broader accessibility audit, including colour contrast and cross-browser behaviour, is planned during Phase 6.

---

## Project Structure

The following tree summarizes the current application structure and major source files.

```text
portfolio/
├── public/
│   └── favicon.svg
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── EducationCard.tsx
│   │   ├── ExperienceCard.tsx
│   │   ├── ExperienceFilter.tsx
│   │   ├── ExperienceTimeline.tsx
│   │   ├── FeaturedProject.tsx
│   │   ├── FeaturedProjects.tsx
│   │   ├── HeroBackground.tsx
│   │   ├── InterestCard.tsx
│   │   ├── MobileMenu.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectDetails.tsx
│   │   ├── ProjectFeatureList.tsx
│   │   ├── ProjectFilter.tsx
│   │   ├── ProjectGrid.tsx
│   │   ├── ProjectMetrics.tsx
│   │   ├── ProjectModal.tsx
│   │   ├── ProjectRepositoryStats.tsx
│   │   ├── ProjectScreenshots.tsx
│   │   ├── ProjectSkeleton.tsx
│   │   ├── ProjectStatus.tsx
│   │   ├── ProjectTechnologyTags.tsx
│   │   ├── ProjectVisual.tsx
│   │   ├── Reveal.tsx
│   │   ├── SectionContainer.tsx
│   │   ├── SectionHeading.tsx
│   │   ├── SocialLinks.tsx
│   │   ├── StaggerContainer.tsx
│   │   ├── StaggerItem.tsx
│   │   └── ThemeToggle.tsx
│   │
│   ├── context/
│   │   ├── ThemeContext.ts
│   │   └── ThemeProvider.tsx
│   │
│   ├── data/
│   │   ├── about.ts
│   │   ├── education.ts
│   │   ├── experience.ts
│   │   ├── navigation.ts
│   │   ├── profile.ts
│   │   └── projects.ts
│   │
│   ├── hooks/
│   │   ├── useActiveSection.ts
│   │   ├── useCanHover.ts
│   │   ├── useGitHubProjects.ts
│   │   └── useTheme.ts
│   │
│   ├── sections/
│   │   ├── About.tsx
│   │   ├── Education.tsx
│   │   ├── Experience.tsx
│   │   ├── Hero.tsx
│   │   └── Projects.tsx
│   │
│   ├── services/
│   │   └── github.ts
│   │
│   ├── types/
│   │   ├── github.ts
│   │   ├── navigation.ts
│   │   ├── project.ts
│   │   └── theme.ts
│   │
│   ├── utils/
│   │   ├── githubCache.ts
│   │   ├── projectFilters.ts
│   │   └── projectMotion.ts
│   │
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts
```

The directory structure continues to evolve as additional portfolio sections and optimization features are implemented.

---

## Getting Started

### Prerequisites

Ensure the following tools are installed:

- Node.js 24.x recommended
- npm
- Git
- A modern web browser

### Installation

Clone the repository:

```bash
git clone https://github.com/vithurank05/portfolio.git
```

Navigate into the project directory:

```bash
cd portfolio
```

Install project dependencies:

```bash
npm install
```

### Environment Configuration

The current application does not require environment variables or GitHub authentication credentials for public repository metadata retrieval.

### Development Server

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

The default Vite development address is typically:

```text
http://localhost:5173
```

### Production Build

Generate an optimized production build:

```bash
npm run build
```

The generated production files are stored in:

```text
dist/
```

### Production Preview

Preview the production build locally:

```bash
npm run preview
```

The default preview address is typically:

```text
http://localhost:4173
```

---

## Available Scripts

| Command | Description |
|---|---|
| `npm install` | Install project dependencies |
| `npm run dev` | Start the development server |
| `npm run build` | Perform TypeScript checks and create a production build |
| `npm run lint` | Run static code analysis |
| `npm run preview` | Preview the production build locally |

---

## Testing and Quality Assurance

The portfolio is tested incrementally throughout development.

Testing focuses on functionality, responsive behaviour, accessibility, API reliability, and production build verification.

### Functional Testing

Manual functional testing includes:

- Navigation links
- Active section tracking
- Mobile navigation
- Theme switching
- Theme persistence
- Social media links
- University website link
- Experience category filtering
- Dynamic experience counts
- Expandable experience cards
- Featured experience indicators
- Featured project navigation
- Project category filtering
- Dynamic project counts
- Project detail modals
- Repository metadata presentation
- Repository link availability
- Loading and fallback states

### GitHub Integration Testing

GitHub integration verification includes:

- Successful public repository requests
- Repository metadata validation
- Repository error classification
- Request cancellation handling
- Fresh cache reuse
- Structured error persistence
- Repository cooldown handling
- Simulated global rate-limit activation
- Global cooldown checks for unrelated repositories
- Curated project content availability

### Offline Behaviour Testing

Offline testing verifies that an already-loaded portfolio remains interactive when network connectivity is interrupted.

This includes:

- Curated project descriptions
- Featured project navigation
- Project category filtering
- Project detail modals
- Previously displayed repository metadata

The application does not currently implement service-worker-based offline loading.

### Phase 3 Verification Results

| Milestone | Manual Checks Passed |
|---|---:|
| Section Heading Animations | 9/9 |
| About Me Animations | 12/12 |
| Education Animations | 13/13 |
| Experience Animations | 17/17 |
| Animation and Accessibility Verification | 30/30 |
| Final Integration Verification | 34/34 |
| **Total** | **115/115** |

### Phase 4 Verification Results

| Milestone | Manual Checks Passed |
|---|---:|
| Responsive Device Verification | 9/9 |
| Responsive Functionality | 16/16 |
| Animation and Reduced-Motion Verification | 20/20 |
| GitHub Integration Verification | 13/13 |
| Offline and Cached Behaviour | 14/14 |
| Keyboard and Accessibility Verification | 26/26 |
| Full Portfolio Integration | 31/31 |
| Production Verification | 12/12 |
| **Total** | **141/141** |

### Combined Verification Summary

| Development Phase | Manual Checks Passed |
|---|---:|
| Phase 3 | 115 |
| Phase 4 | 141 |
| **Combined Documented Checks** | **256** |

These figures represent developer-reported manual verification checks across selected development milestones.

Some checks overlap between milestones. These figures do not represent unique automated test cases, automated test coverage, or formal accessibility certification.

### Cache Verification

A Phase 4 cache inspection produced the following observed results:

| Property | Observed Value |
|---|---|
| Total Cached Repositories | 9 |
| Fresh Cached Repositories | 9 |
| Stale Cached Repositories | 0 |
| Repository Cooldowns | 1 |
| Global Rate Limited | false |
| Global Retry Timestamp | null |

These results represent a point-in-time development observation. Repository availability, cache contents, and cooldown states may change over time.

A separate simulated rate-limit test confirmed that the global cooldown was activated and that an unrelated repository was subject to the cooldown logic.

### Production Verification

| Verification | Result |
|---|---|
| TypeScript Compilation | Passed |
| Production Build | Passed |
| Static Code Analysis | Passed |
| Production Preview | Passed |
| Responsive Layout Checks | Passed |
| Theme Functionality | Passed |
| Animation Verification | Passed |
| Experience Functionality | Passed |
| Project Functionality | Passed |
| GitHub Integration | Passed |
| Cache and Cooldown Verification | Passed |
| Manual Accessibility Checks | Passed |
| Full Portfolio Integration | Passed |

### Build Verification Commands

Before completing each major development phase:

```bash
npm run build
npm run lint
```

The production build is also reviewed using:

```bash
npm run preview
```

---

## Development Roadmap

The project follows a structured, incremental development roadmap.

### Phase 0 — Development Environment

- [x] Configure macOS development environment
- [x] Install Visual Studio Code
- [x] Configure Git
- [x] Install Homebrew
- [x] Install Node.js and npm
- [x] Configure GitHub CLI
- [x] Install development extensions
- [x] Configure project workspace

### Phase 1 — Project Foundation

- [x] Initialize React and TypeScript project
- [x] Configure Vite
- [x] Install Tailwind CSS
- [x] Install animation libraries
- [x] Install interface icon libraries
- [x] Establish project directory structure
- [x] Configure Git repository
- [x] Configure .gitignore
- [x] Verify production build
- [x] Push project foundation to GitHub

### Phase 2 — Premium Design and Theme System

- [x] Establish colour palette
- [x] Configure typography
- [x] Create reusable theme tokens
- [x] Implement Theme Context
- [x] Implement Theme Provider
- [x] Implement light mode
- [x] Implement dark mode
- [x] Implement system theme detection
- [x] Implement theme persistence
- [x] Create responsive navigation
- [x] Create mobile navigation
- [x] Implement active section tracking
- [x] Create animated Hero section
- [x] Integrate professional social links
- [x] Perform responsive testing
- [x] Verify accessibility baseline
- [x] Update documentation
- [x] Push Phase 2 to GitHub

### Phase 3 — Core Portfolio Sections

- [x] Content planning and visual design
- [x] Create reusable SectionHeading component
- [x] Create reusable SectionContainer component
- [x] Create About Me data model
- [x] Create technical interest cards
- [x] Implement About Me section
- [x] Create Education data model
- [x] Create EducationCard component
- [x] Implement Education section
- [x] Create Experience data model
- [x] Implement experience category filtering
- [x] Create expandable experience cards
- [x] Create interactive experience timeline
- [x] Integrate Experience section
- [x] Create reusable Reveal component
- [x] Create StaggerContainer component
- [x] Create StaggerItem component
- [x] Animate section headings
- [x] Animate About Me section
- [x] Animate Education section
- [x] Animate Experience section
- [x] Perform animation and accessibility testing
- [x] Perform final integration testing
- [x] Update project documentation
- [x] Commit and push Phase 3 to GitHub

### Phase 4 — Interactive GitHub Projects

- [x] Define project data architecture
- [x] Create centralized project information
- [x] Define TypeScript project interfaces
- [x] Define GitHub API response types
- [x] Create GitHub API service
- [x] Implement repository data retrieval
- [x] Implement runtime API response validation
- [x] Implement request timeout handling
- [x] Implement controlled request concurrency
- [x] Implement GitHub data caching
- [x] Implement fresh and stale cache handling
- [x] Implement API error handling
- [x] Implement structured failure persistence
- [x] Implement repository-specific cooldowns
- [x] Implement global rate-limit protection
- [x] Implement request deduplication
- [x] Implement fallback project data
- [x] Create featured project components
- [x] Implement featured project carousel
- [x] Create reusable project cards
- [x] Implement project category filtering
- [x] Implement dynamic category counts
- [x] Implement project status indicators
- [x] Implement project metrics
- [x] Implement project technology tags
- [x] Implement detailed project views
- [x] Implement accessible project modals
- [x] Integrate repository links
- [x] Display available repository metadata
- [x] Implement loading skeletons
- [x] Implement screenshot presentation support
- [x] Implement project visual fallbacks
- [x] Implement responsive project layouts
- [x] Add project animations
- [x] Implement touch-aware hover interactions
- [x] Implement reduced-motion support
- [x] Perform responsive testing
- [x] Perform GitHub integration verification
- [x] Perform offline and cooldown testing
- [x] Perform keyboard and accessibility testing
- [x] Perform full portfolio integration testing
- [x] Verify production build and lint
- [x] Complete final acceptance review
- [x] Update project documentation
- [x] Commit and push Phase 4 to GitHub

### Phase 5 — Technical Skills and Contact

- [ ] Create technical skills data architecture
- [ ] Organize technical skills into categories
- [ ] Distinguish established skills from technologies being learned
- [ ] Create reusable skill components
- [ ] Implement interactive skill categories
- [ ] Implement responsive skills section
- [ ] Create professional contact section
- [ ] Integrate existing GitHub profile link
- [ ] Integrate existing LinkedIn profile link
- [ ] Integrate existing email contact link
- [ ] Refine final footer
- [ ] Perform integration testing
- [ ] Update documentation
- [ ] Push Phase 5 to GitHub

### Phase 6 — Optimization and Final Polish

- [ ] Review application architecture
- [ ] Optimize component rendering
- [ ] Review production bundle size
- [ ] Optimize images and assets
- [ ] Add project screenshots and demonstrations where available
- [ ] Review loading performance
- [ ] Review GitHub cache edge cases
- [ ] Evaluate automated testing coverage
- [ ] Improve search engine optimization
- [ ] Review page metadata
- [ ] Review colour contrast
- [ ] Perform comprehensive accessibility testing
- [ ] Review continuous background animations
- [ ] Review keyboard focus during reveal animations
- [ ] Perform cross-browser testing
- [ ] Perform physical mobile device testing
- [ ] Review all portfolio content
- [ ] Resolve outstanding issues
- [ ] Capture portfolio screenshots
- [ ] Finalize project documentation
- [ ] Push Phase 6 to GitHub

### Phase 7 — Public Deployment

- [ ] Configure Vercel deployment
- [ ] Connect GitHub repository
- [ ] Configure production build settings
- [ ] Deploy portfolio website
- [ ] Verify public website functionality
- [ ] Configure final website metadata
- [ ] Verify social sharing previews
- [ ] Verify production performance
- [ ] Configure custom domain if desired
- [ ] Add public website link to README
- [ ] Complete final release verification

---

## Development Workflow

The project follows an incremental development workflow focused on maintainability and meaningful version control.

```text
Plan
  ↓
Implement
  ↓
Test
  ↓
Review
  ↓
Document
  ↓
Commit
  ↓
Push
```

### Version Control

Git and GitHub are used to maintain project history and track development milestones.

Commit messages follow a descriptive convention.

Completed milestone commit examples:

```text
chore: initialize portfolio project

feat: complete phase 1 portfolio foundation

feat: implement premium design and theme switching

feat: implement core portfolio sections and scroll animations
```

Planned Phase 4 milestone commit:

```text
feat: implement interactive project showcase and GitHub integration
```

### Development Practices

- Component-based architecture
- Separation of concerns
- Centralized application data
- Reusable TypeScript definitions
- Runtime API response validation
- Responsive-first design
- Consistent design tokens
- Incremental feature development
- Client-side caching
- Graceful error handling
- Manual functionality verification
- Static code analysis
- Production build verification
- Meaningful Git commits
- Continuous documentation updates

---

## Known Limitations

The portfolio remains under active development.

Current limitations include:

- GitHub metadata availability depends on the public GitHub API.
- Unauthenticated API requests are subject to GitHub rate limits.
- Some repositories may be inaccessible through the public API.
- Repository metadata may be temporarily outdated when cached.
- Cache storage is local to the browser and website origin.
- Request cooldowns do not automatically schedule background retries.
- Full offline page loading is not implemented.
- Project screenshot support is implemented, but screenshot assets are still pending.
- Technical Skills and Contact remain upcoming sections.
- Testing currently relies primarily on manual verification and static analysis.
- Comprehensive automated testing and accessibility auditing remain future improvements.
- Public deployment has not yet been completed.

Curated project information remains available independently of successful GitHub metadata retrieval.

---

## Future Enhancements

Planned improvements include:

- Categorized technical skills
- Interactive skill presentation
- Dedicated professional contact section
- Final footer refinements
- Project screenshots and demonstrations
- Additional project documentation links
- Expanded automated testing
- Enhanced accessibility
- Improved performance
- Production bundle optimization
- Image and asset optimization
- Search engine optimization
- Social sharing metadata
- Cross-browser verification
- Public deployment
- Custom domain integration

---

## Author

### Vithuran Kankatharan

**Computer Science Student**

Ontario Tech University

Bachelor of Science (Honours) in Computer Science

Expected Graduation: 2028

### Professional Links

- GitHub: [vithurank05](https://github.com/vithurank05)
- LinkedIn: [Vithuran Kankatharan](https://www.linkedin.com/in/vithuran-kankatharan-2b046a21b/)
- Email: [vithuran.kankatharan@ontariotechu.net](mailto:vithuran.kankatharan@ontariotechu.net)

### Availability

Open to Summer 2027, Fall 2027, and Winter 2028 opportunities.

---

## Project Status

**Status:** Active Development

**Current Phase:** Phase 4 — Interactive GitHub Projects

**Next Phase:** Phase 5 — Technical Skills and Contact

### Development Progress

| Phase | Description | Status |
|---|---|---|
| 0 | Development Environment | Complete |
| 1 | Project Foundation | Complete |
| 2 | Premium Design and Theme System | Complete |
| 3 | Core Portfolio Sections | Complete |
| 4 | Interactive GitHub Projects | Implementation and Testing Complete |
| 5 | Technical Skills and Contact | Pending |
| 6 | Optimization and Final Polish | Pending |
| 7 | Public Deployment | Pending |

The project foundation, premium design system, responsive navigation, theme management, Hero section, About Me section, Education section, interactive Experience timeline, and interactive Projects section have been implemented and manually verified.

Phase 4 introduces ten curated technical projects, a featured project carousel, dynamic category filtering, detailed project modals, GitHub REST API integration, persistent repository caching, structured error handling, and global rate-limit protection.

Phase 4 implementation, integration testing, production verification, and documentation are complete. The final milestone commit and GitHub push are complete.

The next development phase will focus on building the Technical Skills and Contact sections, completing the primary portfolio content before optimization and public deployment.

---

<p align="center">
  Designed and developed by Vithuran Kankatharan.
</p>

<p align="center">
  Built with React, TypeScript, Tailwind CSS, Framer Motion, and the GitHub REST API.
</p>
