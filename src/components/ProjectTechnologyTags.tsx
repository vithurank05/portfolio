
interface ProjectTechnologyTagsProps {
  technologies: string[];
  maxVisible?: number;
}

export function ProjectTechnologyTags({
  technologies,
  maxVisible,
}: ProjectTechnologyTagsProps) {
  const visibleTechnologies =
    maxVisible === undefined
      ? technologies
      : technologies.slice(0, maxVisible);

  const remainingCount =
    technologies.length - visibleTechnologies.length;

  return (
    <ul
      aria-label="Project technologies"
      className="flex flex-wrap gap-2"
    >
      {visibleTechnologies.map((technology) => (
        <li
          key={technology}
          className="rounded-lg border border-border bg-background px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent/40 hover:text-accent"
        >
          {technology}
        </li>
      ))}

      {remainingCount > 0 && (
        <li
          title={technologies
            .slice(visibleTechnologies.length)
            .join(", ")}
          className="rounded-lg border border-accent/20 bg-accent/5 px-3 py-1.5 font-mono text-xs text-accent"
        >
          +{remainingCount} more
        </li>
      )}
    </ul>
  );
}
