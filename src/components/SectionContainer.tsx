
import type { ReactNode } from "react";

interface SectionContainerProps {
  id: string;
  headingId: string;
  children: ReactNode;
  variant?: "default" | "surface";
  className?: string;
}

export function SectionContainer({
  id,
  headingId,
  children,
  variant = "default",
  className = "",
}: SectionContainerProps) {
  const backgroundClass =
    variant === "surface"
      ? "bg-surface"
      : "bg-background";

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`relative border-t border-border py-20 transition-colors duration-300 sm:py-24 lg:py-28 ${backgroundClass} ${className}`}
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12">
        {children}
      </div>
    </section>
  );
}
