
import {
  Star,
  GitFork,
  Circle,
  Database,
  Info,
} from "lucide-react";

import { ProjectSkeleton } from "./ProjectSkeleton";

import type {
  GitHubFetchResult,
} from "../types/github";

interface ProjectRepositoryStatsProps {
  github: GitHubFetchResult;
  isLoading?: boolean;
}

export function ProjectRepositoryStats({
  github,
  isLoading = false,
}: ProjectRepositoryStatsProps) {
  const metadata = github.metadata;

  if (!metadata) {
    if (isLoading || github.status === "loading") {
      return <ProjectSkeleton />;
    }

    return (
      <div className="flex items-center gap-2 text-xs text-muted">
        <Info
          size={14}
          className="shrink-0"
          aria-hidden="true"
        />

        GitHub metadata unavailable
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
      <span className="inline-flex items-center gap-1.5">
        <Star size={15} aria-hidden="true" />

        {metadata.stars.toLocaleString()}

        <span className="sr-only">
          GitHub stars
        </span>
      </span>

      <span className="inline-flex items-center gap-1.5">
        <GitFork size={15} aria-hidden="true" />

        {metadata.forks.toLocaleString()}

        <span className="sr-only">
          GitHub forks
        </span>
      </span>

      {metadata.language && (
        <span className="inline-flex items-center gap-1.5">
          <Circle
            size={9}
            fill="currentColor"
            className="text-accent"
            aria-hidden="true"
          />

          {metadata.language}
        </span>
      )}

      {github.source === "cache" && (
        <span className="inline-flex items-center gap-1.5">
          <Database
            size={13}
            aria-hidden="true"
          />

          Cached
        </span>
      )}
    </div>
  );
}
