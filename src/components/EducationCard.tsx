
import { motion, useReducedMotion } from "framer-motion";

import {
  GraduationCap,
  CalendarDays,
  MapPin,
  ExternalLink,
  CircleCheck,
} from "lucide-react";

import type { EducationEntry } from "../data/education";

interface EducationCardProps {
  education: EducationEntry;
}

export function EducationCard({
  education,
}: EducationCardProps) {
  const shouldReduceMotion = useReducedMotion();

  const isInProgress =
    education.status === "in-progress";

  return (
    <motion.article
      whileHover={
        shouldReduceMotion
          ? undefined
          : { y: -4 }
      }
      transition={{
        duration: shouldReduceMotion ? 0 : 0.2,
        ease: "easeOut",
      }}
      className="rounded-2xl border border-border bg-background p-6 transition-colors duration-300 hover:border-accent/50 sm:p-8 lg:p-10"
    >

      {/* University information */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">

        {/* Education icon */}
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent">
          <GraduationCap
            size={32}
            strokeWidth={1.7}
            aria-hidden="true"
          />
        </div>

        {/* Institution and degree */}
        <div className="min-w-0 flex-1">
          <h3 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {education.institution}
          </h3>

          <p className="mt-2 text-base font-medium leading-relaxed text-accent sm:text-lg">
            {education.degree}
          </p>

          <div className="mt-3 flex items-center gap-2 text-sm text-muted">
            <MapPin
              size={16}
              className="shrink-0"
              aria-hidden="true"
            />

            <span>{education.location}</span>
          </div>
        </div>

      </div>

      {/* Academic timeline and status */}
      <div className="mt-6 flex flex-wrap items-center gap-4 sm:justify-between">

        <div className="flex items-center gap-2 text-sm text-muted">
          <CalendarDays
            size={17}
            aria-hidden="true"
          />

          <span>
            {education.startYear} –{" "}
            {education.expectedGraduationYear}
            {isInProgress ? " (Expected)" : ""}
          </span>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1.5 text-xs font-medium text-green-700 dark:text-green-400">
          <CircleCheck
            size={15}
            aria-hidden="true"
          />

          {isInProgress ? "In Progress" : "Completed"}
        </div>

      </div>

      {/* Academic foundation */}
      <div className="mt-8 border-t border-border pt-8">
        <h4 className="text-lg font-semibold text-foreground">
          Academic Foundation
        </h4>

        <p className="mt-3 max-w-4xl text-base leading-relaxed text-muted">
          {education.description}
        </p>
      </div>

      {/* Areas of study */}
      <div className="mt-8">
        <h4 className="text-lg font-semibold text-foreground">
          Areas of Study
        </h4>

        <ul className="mt-4 flex flex-wrap gap-2">
          {education.areasOfStudy.map((area) => (
            <li
              key={area}
              className="rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium text-muted transition-colors duration-200 hover:border-accent/50 hover:text-accent"
            >
              {area}
            </li>
          ))}
        </ul>
      </div>

      {/* Official university website */}
      <div className="mt-8 border-t border-border pt-6">
        <a
          href={education.website}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${education.institution} website (opens in a new tab)`}
          className="group inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
        >
          Visit University Website

          <ExternalLink
            size={16}
            aria-hidden="true"
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      </div>

    </motion.article>
  );
}
