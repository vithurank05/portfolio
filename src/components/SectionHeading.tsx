
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
  alignment?: "left" | "center";
}

export function SectionHeading({
  id,
  number,
  eyebrow,
  title,
  description,
  alignment = "left",
}: SectionHeadingProps) {
  const isCentered = alignment === "center";

  return (
    <Reveal
      direction="up"
      duration={0.5}
      distance={20}
      once={true}
      className="mb-10 md:mb-14"
    >
      <header
        className={
          isCentered
            ? "text-center"
            : "text-left"
        }
      >

        {/* Section number and eyebrow */}
        <div
          className={`mb-4 flex items-center gap-3 ${
            isCentered
              ? "justify-center"
              : "justify-start"
          }`}
        >
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-accent sm:text-sm">
            {number} / {eyebrow}
          </span>

          <span
            aria-hidden="true"
            className="h-px w-8 bg-accent/50 sm:w-12"
          />
        </div>

        {/* Main section heading */}
        <h2
          id={id}
          className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl"
        >
          {title}

          <span
            aria-hidden="true"
            className="text-accent"
          >
            .
          </span>
        </h2>

        {/* Optional section description */}
        {description && (
          <p
            className={`mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg ${
              isCentered ? "mx-auto" : ""
            }`}
          >
            {description}
          </p>
        )}

      </header>
    </Reveal>
  );
}
