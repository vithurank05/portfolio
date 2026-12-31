
interface ProjectSkeletonProps {
  className?: string;
}

export function ProjectSkeleton({
  className = "",
}: ProjectSkeletonProps) {
  return (
    <div
      role="status"
      className={`flex flex-wrap items-center gap-4 ${className}`}
    >
      <span className="sr-only">
        Loading GitHub repository information
      </span>

      <div
        aria-hidden="true"
        className="flex animate-pulse items-center gap-2 motion-reduce:animate-none"
      >
        <div className="h-4 w-4 rounded bg-muted/20" />

        <div className="h-3 w-5 rounded bg-muted/20" />
      </div>

      <div
        aria-hidden="true"
        className="flex animate-pulse items-center gap-2 motion-reduce:animate-none"
      >
        <div className="h-4 w-4 rounded bg-muted/20" />

        <div className="h-3 w-5 rounded bg-muted/20" />
      </div>

      <div
        aria-hidden="true"
        className="h-3 w-16 animate-pulse rounded bg-muted/20 motion-reduce:animate-none"
      />
    </div>
  );
}
