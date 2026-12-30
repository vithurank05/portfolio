
import { useId, useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  CalendarDays,
  MapPin,
  ChevronDown,
  Check,
  Star,
} from "lucide-react";

import type { ExperienceEntry } from "../data/experience";

interface ExperienceCardProps {
  experience: ExperienceEntry;
}

// Convert YYYY-MM dates into readable month and year labels
function formatExperienceDate(date: string): string {
  const [year, month] = date.split("-").map(Number);

  return new Intl.DateTimeFormat("en-CA", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(
    new Date(Date.UTC(year, month - 1, 1))
  );
}

export function ExperienceCard({
  experience,
}: ExperienceCardProps) {
  const shouldReduceMotion = useReducedMotion();

  const [isExpanded, setIsExpanded] = useState(
    experience.featured
  );

  const detailsId = useId();

  const isCurrent = experience.endDate === null;

  const startDate = formatExperienceDate(
    experience.startDate
  );

  const endDate = experience.endDate
    ? formatExperienceDate(experience.endDate)
    : "Present";

  return (
    <motion.article
      className={`min-w-0 rounded-2xl border bg-surface p-5 transition-colors duration-300 sm:p-7 ${
        experience.featured
          ? "border-accent/50"
          : "border-border hover:border-accent/40"
      }`}
    >

      {/* Employment dates and featured status */}
      <div className="flex flex-wrap items-center justify-between gap-3">

        <div className="flex items-center gap-2 font-mono text-xs text-accent sm:text-sm">
          <CalendarDays
            size={16}
            className="shrink-0"
            aria-hidden="true"
          />

          <span>
            {startDate} – {endDate}
          </span>
        </div>

        {experience.featured && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent">
            <Star
              size={13}
              aria-hidden="true"
            />

            Featured Experience
          </span>
        )}

      </div>

      {/* Organization and role */}
      <div className="mt-4">

        <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
          {experience.organization}
        </h3>

        <p className="mt-2 text-base font-medium text-accent sm:text-lg">
          {experience.role}
        </p>

      </div>

      {/* Location and current status */}
      <div className="mt-3 flex flex-wrap items-center gap-3">

        <div className="flex items-center gap-2 text-sm text-muted">
          <MapPin
            size={15}
            className="shrink-0"
            aria-hidden="true"
          />

          <span>{experience.location}</span>
        </div>

        {isCurrent && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-green-500/10 px-2.5 py-1 text-xs font-medium text-green-700 dark:text-green-400">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-green-500"
            />

            Current
          </span>
        )}

      </div>

      {/* Experience summary */}
      <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
        {experience.description}
      </p>

      {/* Expandable experience details */}
      <div id={detailsId}>
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              key="experience-details"
              initial={
                shouldReduceMotion
                  ? false
                  : { height: 0, opacity: 0 }
              }
              animate={{
                height: "auto",
                opacity: 1,
              }}
              exit={{
                height: 0,
                opacity: 0,
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.25,
                ease: "easeInOut",
              }}
              className="overflow-hidden"
            >

              <div className="mt-6 border-t border-border pt-6">

                {/* Responsibilities */}
                <h4 className="text-sm font-semibold text-foreground sm:text-base">
                  Responsibilities & Contributions
                </h4>

                <ul className="mt-4 space-y-3">
                  {experience.responsibilities.map(
                    (responsibility) => (
                      <li
                        key={responsibility}
                        className="flex items-start gap-3"
                      >
                        <Check
                          size={17}
                          className="mt-0.5 shrink-0 text-accent"
                          aria-hidden="true"
                        />

                        <span className="text-sm leading-relaxed text-muted">
                          {responsibility}
                        </span>
                      </li>
                    )
                  )}
                </ul>

                {/* Associated skills */}
                <div className="mt-6">
                  <h4 className="text-sm font-semibold text-foreground sm:text-base">
                    Skills & Technologies
                  </h4>

                  <ul className="mt-3 flex flex-wrap gap-2">
                    {experience.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-accent/50 hover:text-accent"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Expand and collapse button */}
      <div className="mt-6 border-t border-border pt-4">

        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={detailsId}
          aria-label={`${isExpanded ? "Hide" : "View"} experience details for ${experience.organization}`}
          onClick={() => setIsExpanded((previous) => !previous)}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg py-2 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
        >
          {isExpanded
            ? "Show Less"
            : "View Experience Details"}

          <motion.span
            animate={{
              rotate: isExpanded ? 180 : 0,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.2,
            }}
            className="inline-flex"
          >
            <ChevronDown
              size={18}
              aria-hidden="true"
            />
          </motion.span>

        </button>

      </div>

    </motion.article>
  );
}
