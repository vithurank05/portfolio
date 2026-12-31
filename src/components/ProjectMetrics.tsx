
import type { ProjectMetric } from "../types/project";

interface ProjectMetricsProps {
  metrics: ProjectMetric[];
  maxVisible?: number;
}

export function ProjectMetrics({
  metrics,
  maxVisible,
}: ProjectMetricsProps) {
  const visibleMetrics =
    maxVisible === undefined
      ? metrics
      : metrics.slice(0, maxVisible);

  if (visibleMetrics.length === 0) {
    return null;
  }

  return (
    <dl
      aria-label="Project achievements"
      className="grid grid-cols-2 gap-3 sm:grid-cols-3"
    >
      {visibleMetrics.map((metric) => (
        <div
          key={metric.label}
          title={metric.description}
          className="flex min-w-0 flex-col rounded-xl border border-border bg-background p-4"
        >
          <dt className="order-2 mt-2 text-xs leading-relaxed text-muted">
            {metric.label}
          </dt>

          <dd className="order-1 break-words font-mono text-xl font-bold text-accent sm:text-2xl">
            {metric.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
