
import { useState } from "react";

import { SectionContainer } from "../components/SectionContainer";
import { SectionHeading } from "../components/SectionHeading";
import { ExperienceFilter } from "../components/ExperienceFilter";
import { ExperienceTimeline } from "../components/ExperienceTimeline";
import { Reveal } from "../components/Reveal";

import {
  experienceContent,
  experienceEntries,
} from "../data/experience";

import type {
  ExperienceFilter as ExperienceFilterType,
} from "../data/experience";

export function Experience() {
  const [activeFilter, setActiveFilter] =
    useState<ExperienceFilterType>("all");

  // Filter experiences by the selected category
  const filteredExperiences =
    activeFilter === "all"
      ? experienceEntries
      : experienceEntries.filter(
          (experience) =>
            experience.category === activeFilter
        );

  return (
    <SectionContainer
      id="experience"
      headingId="experience-heading"
      variant="default"
    >
      {/* Animated section heading */}
      <SectionHeading
        id="experience-heading"
        number={experienceContent.heading.number}
        eyebrow={experienceContent.heading.eyebrow}
        title={experienceContent.heading.title}
        description={experienceContent.heading.description}
      />

      {/* Animated experience filters */}
      <Reveal
        direction="up"
        duration={0.5}
        distance={20}
        once={true}
      >
        <ExperienceFilter
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          experiences={experienceEntries}
        />
      </Reveal>

      {/* Animated experience timeline */}
      <Reveal
        direction="up"
        duration={0.5}
        distance={20}
        delay={0.12}
        once={true}
        className="min-w-0"
      >
        <ExperienceTimeline
          experiences={filteredExperiences}
        />
      </Reveal>
    </SectionContainer>
  );
}
