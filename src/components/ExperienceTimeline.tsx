
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  BriefcaseBusiness,
  HeartHandshake,
  Users,
  Inbox,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import { ExperienceCard } from "./ExperienceCard";

import type {
  ExperienceCategory,
  ExperienceEntry,
} from "../data/experience";

interface ExperienceTimelineProps {
  experiences: ExperienceEntry[];
}

// Category-specific timeline icons
const categoryIcons: Record<
  ExperienceCategory,
  LucideIcon
> = {
  work: BriefcaseBusiness,
  volunteer: HeartHandshake,
  clubs: Users,
};

export function ExperienceTimeline({
  experiences,
}: ExperienceTimelineProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div>

      {/* Empty state */}
      {experiences.length === 0 && (
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-border bg-surface px-6 py-12 text-center">

          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10 text-accent">
            <Inbox
              size={28}
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </div>

          <h3 className="text-lg font-semibold text-foreground">
            No experiences found
          </h3>

          <p className="mt-2 text-sm text-muted">
            Try selecting a different experience category.
          </p>

        </div>
      )}

      {/* Experience timeline */}
      <ol
        aria-label="Experience timeline"
        className="relative"
      >
        <AnimatePresence initial={false}>
          {experiences.map((experience, index) => {
            const Icon = categoryIcons[experience.category];

            const isLast =
              index === experiences.length - 1;

            return (
              <motion.li
                key={experience.id}
                layout={!shouldReduceMotion}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 12 }
                }
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -8 }
                }
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.25,
                  ease: "easeOut",
                }}
                className={`relative grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-3 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-6 ${
                  isLast ? "" : "pb-6 sm:pb-8"
                }`}
              >

                {/* Timeline connecting line */}
                {!isLast && (
                  <div
                    aria-hidden="true"
                    className="absolute bottom-0 left-4 top-8 w-px -translate-x-1/2 bg-border sm:left-6 sm:top-12"
                  />
                )}

                {/* Timeline category marker */}
                <div
                  aria-hidden="true"
                  className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border bg-surface text-accent sm:h-12 sm:w-12 ${
                    experience.featured
                      ? "border-accent shadow-sm"
                      : "border-border"
                  }`}
                >
                  <Icon
                    strokeWidth={1.8}
                    className="h-4 w-4 sm:h-5 sm:w-5"
                  />
                </div>

                {/* Experience card */}
                <div className="min-w-0">
                  <ExperienceCard
                    experience={experience}
                  />
                </div>

              </motion.li>
            );
          })}
        </AnimatePresence>
      </ol>

    </div>
  );
}
