
import { SectionContainer } from "../components/SectionContainer";
import { SectionHeading } from "../components/SectionHeading";
import { EducationCard } from "../components/EducationCard";

import { StaggerContainer } from "../components/StaggerContainer";
import { StaggerItem } from "../components/StaggerItem";

import {
  educationContent,
  educationEntries,
} from "../data/education";

export function Education() {
  return (
    <SectionContainer
      id="education"
      headingId="education-heading"
      variant="surface"
    >
      {/* Animated section heading */}
      <SectionHeading
        id="education-heading"
        number={educationContent.heading.number}
        eyebrow={educationContent.heading.eyebrow}
        title={educationContent.heading.title}
        description={educationContent.heading.description}
      />

      {/* Animated education cards */}
      <StaggerContainer
        staggerDelay={0.12}
        initialDelay={0.15}
        className="grid gap-6"
      >
        {educationEntries.map((education) => (
          <StaggerItem
            key={education.id}
            distance={20}
            duration={0.5}
            className="min-w-0"
          >
            <EducationCard education={education} />
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionContainer>
  );
}
