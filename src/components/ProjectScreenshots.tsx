
import { useState } from "react";

import { ImageOff } from "lucide-react";

import type {
  ProjectScreenshot,
} from "../types/project";

// ==================================================
// Component properties
// ==================================================

interface ProjectScreenshotsProps {
  screenshots: ProjectScreenshot[];
}

interface ScreenshotCardProps {
  screenshot: ProjectScreenshot;
}

// ==================================================
// Individual screenshot
// ==================================================

function ScreenshotCard({
  screenshot,
}: ScreenshotCardProps) {
  const [hasError, setHasError] =
    useState(false);

  return (
    <figure className="min-w-0 overflow-hidden rounded-xl border border-border bg-surface">
      {hasError ? (
        <div className="flex aspect-video flex-col items-center justify-center gap-3 bg-surface px-4 text-center">
          <ImageOff
            size={28}
            className="text-muted"
            aria-hidden="true"
          />

          <p className="text-sm text-muted">
            Screenshot unavailable
          </p>
        </div>
      ) : (
        <img
          src={screenshot.src}
          alt={screenshot.alt}
          loading="lazy"
          decoding="async"
          onError={() => setHasError(true)}
          className="aspect-video w-full object-contain"
        />
      )}

      {screenshot.caption && (
        <figcaption className="border-t border-border px-4 py-3 text-xs leading-relaxed text-muted">
          {screenshot.caption}
        </figcaption>
      )}
    </figure>
  );
}

// ==================================================
// Screenshot gallery
// ==================================================

export function ProjectScreenshots({
  screenshots,
}: ProjectScreenshotsProps) {
  if (screenshots.length === 0) {
    return null;
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {screenshots.map((screenshot) => (
        <ScreenshotCard
          key={screenshot.src}
          screenshot={screenshot}
        />
      ))}
    </div>
  );
}
