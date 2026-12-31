
import { useState } from "react";

import {
  Cloud,
  ChartNoAxesCombined,
  Gamepad2,
  Globe,
  Headset,
  LayoutDashboard,
  MessagesSquare,
  Database,
  Landmark,
  Smartphone,
  Code2,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import type {
  Project,
  ProjectIcon,
} from "../types/project";

const projectIcons: Record<ProjectIcon, LucideIcon> = {
  cloud: Cloud,
  chart: ChartNoAxesCombined,
  gamepad: Gamepad2,
  globe: Globe,
  headset: Headset,
  dashboard: LayoutDashboard,
  messages: MessagesSquare,
  database: Database,
  bank: Landmark,
  smartphone: Smartphone,
  code: Code2,
};

interface ProjectVisualProps {
  project: Project;
  className?: string;
}

export function ProjectVisual({
  project,
  className = "",
}: ProjectVisualProps) {
  const Icon = projectIcons[project.icon];

  const screenshot = project.screenshots[0];

  const [failedImage, setFailedImage] =
    useState<string | null>(null);

  const showScreenshot =
    screenshot && failedImage !== screenshot.src;

  return (
    <div
      className={`relative isolate flex min-h-48 items-center justify-center overflow-hidden bg-accent/5 ${className}`}
    >
      {showScreenshot ? (
        <img
          src={screenshot.src}
          alt={screenshot.alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailedImage(screenshot.src)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(var(--color-accent) 1px, transparent 1px), linear-gradient(90deg, var(--color-accent) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
              maskImage:
                "radial-gradient(ellipse at center, black, transparent 75%)",
            }}
          />

          <div
            aria-hidden="true"
            className="absolute h-56 w-56 rounded-full bg-accent/10 blur-3xl"
          />

          <div
            aria-hidden="true"
            className="absolute h-40 w-40 rounded-full border border-dashed border-accent/30"
          />

          <div
            aria-hidden="true"
            className="absolute h-32 w-32 rounded-full border border-accent/20"
          />

          <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-accent/20 bg-surface shadow-lg">
            <Icon
              size={44}
              strokeWidth={1.5}
              className="text-accent"
              aria-hidden="true"
            />
          </div>
        </>
      )}

      <span className="absolute bottom-4 left-4 rounded-md border border-border bg-background/90 px-3 py-1.5 font-mono text-xs text-muted">
        {project.type === "individual"
          ? "Independent Project"
          : "Team Project"}
      </span>
    </div>
  );
}
