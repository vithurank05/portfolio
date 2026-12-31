
import {
  CircleCheck,
  Clock,
  LoaderCircle,
} from "lucide-react";

import type {
  ProjectFeature,
} from "../types/project";

// ==================================================
// Feature status configuration
// ==================================================

const featureStatusConfig = {
  implemented: {
    label: "Implemented",
    icon: CircleCheck,
    className:
      "text-emerald-700 dark:text-emerald-400",
  },

  "in-development": {
    label: "In Development",
    icon: LoaderCircle,
    className: "text-accent",
  },

  planned: {
    label: "Planned",
    icon: Clock,
    className:
      "text-amber-700 dark:text-amber-400",
  },
} as const;

// ==================================================
// Component properties
// ==================================================

interface ProjectFeatureListProps {
  features: ProjectFeature[];
}

// ==================================================
// Project feature list
// ==================================================

export function ProjectFeatureList({
  features,
}: ProjectFeatureListProps) {
  if (features.length === 0) {
    return null;
  }

  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {features.map((feature) => {
        const config =
          featureStatusConfig[feature.status];

        const Icon = config.icon;

        return (
          <li
            key={feature.title}
            className="rounded-xl border border-border bg-surface p-4"
          >
            <div className="flex items-start gap-3">
              <Icon
                size={19}
                className={`mt-0.5 shrink-0 ${config.className}`}
                aria-hidden="true"
              />

              <div className="min-w-0">
                <h4 className="text-sm font-semibold text-foreground">
                  {feature.title}
                </h4>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {feature.description}
                </p>

                <span
                  className={`mt-3 inline-block text-xs font-medium ${config.className}`}
                >
                  {config.label}
                </span>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
