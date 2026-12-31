
import type { ProjectStatus as ProjectStatusType }
  from "../types/project";

interface ProjectStatusProps {
  status: ProjectStatusType;
}

const statusConfig: Record<
  ProjectStatusType,
  {
    label: string;
    className: string;
    dotClassName: string;
  }
> = {
  completed: {
    label: "Completed",
    className:
      "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    dotClassName: "bg-emerald-500",
  },

  "in-development": {
    label: "In Development",
    className:
      "border-accent/20 bg-accent/10 text-accent",
    dotClassName: "bg-accent",
  },

  planned: {
    label: "Planned",
    className:
      "border-amber-500/20 bg-amber-500/10 text-amber-700 dark:text-amber-400",
    dotClassName: "bg-amber-500",
  },

  archived: {
    label: "Archived",
    className:
      "border-border bg-background text-muted",
    dotClassName: "bg-muted",
  },
};

export function ProjectStatus({
  status,
}: ProjectStatusProps) {
  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${config.className}`}
    >
      <span
        aria-hidden="true"
        className={`h-2 w-2 shrink-0 rounded-full ${config.dotClassName}`}
      />

      {config.label}
    </span>
  );
}
