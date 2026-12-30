
import { SectionContainer } from "../components/SectionContainer";
import { SectionHeading } from "../components/SectionHeading";
import { InterestCard } from "../components/InterestCard";

import { Reveal } from "../components/Reveal";
import { StaggerContainer } from "../components/StaggerContainer";
import { StaggerItem } from "../components/StaggerItem";

import {
  aboutContent,
  technicalInterests,
  aboutStatistics,
} from "../data/about";

export function About() {
  return (
    <SectionContainer
      id="about"
      headingId="about-heading"
      variant="default"
    >
      {/* Animated section heading */}
      <SectionHeading
        id="about-heading"
        number={aboutContent.heading.number}
        eyebrow={aboutContent.heading.eyebrow}
        title={aboutContent.heading.title}
        description={aboutContent.heading.description}
      />

      {/* Biography and technical interests */}
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">

        {/* Animated biography */}
        <Reveal
          direction="up"
          duration={0.5}
          distance={20}
        >
          <div>
            <h3 className="mb-6 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {aboutContent.biography.title}
            </h3>

            <div className="space-y-4">
              {aboutContent.biography.paragraphs.map(
                (paragraph, index) => (
                  <p
                    key={index}
                    className="leading-relaxed text-muted"
                  >
                    {paragraph}
                  </p>
                )
              )}
            </div>
          </div>
        </Reveal>

        {/* Animated technical interests */}
        <div>
          <Reveal direction="up">
            <h3 className="mb-6 text-xl font-semibold text-foreground">
              Technical Interests
            </h3>
          </Reveal>

          <StaggerContainer
            staggerDelay={0.12}
            initialDelay={0.1}
            className="grid gap-4 sm:grid-cols-2"
          >
            {technicalInterests.map((interest) => (
              <StaggerItem
                key={interest.id}
                className="min-w-0"
              >
                <InterestCard interest={interest} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>

      {/* Animated portfolio statistics */}
      <dl className="mt-12 grid gap-4 sm:grid-cols-3 lg:mt-16">
        {aboutStatistics.map((statistic, index) => (
          <div key={statistic.id}>
            <Reveal
              direction="up"
              delay={index * 0.12}
              className="h-full"
            >
              <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 text-center">
                <dt className="order-2 mt-2 text-sm font-medium text-muted">
                  {statistic.label}
                </dt>

                <dd className="order-1 font-mono text-3xl font-bold text-accent sm:text-4xl">
                  {statistic.value}
                </dd>
              </div>
            </Reveal>
          </div>
        ))}
      </dl>
    </SectionContainer>
  );
}
