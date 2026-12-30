
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

import { navigationItems } from "../data/navigation";
import { useActiveSection } from "../hooks/useActiveSection";
import { ThemeToggle } from "./ThemeToggle";
import { MobileMenu } from "./MobileMenu";

// Main portfolio navigation component
export function Navbar() {
  const activeSection = useActiveSection();

  // Control mobile menu visibility
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Reference to the hamburger button
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Close the mobile menu when pressing Escape
  useEffect(() => {
    if (!isMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  // Close the mobile menu when entering desktop view
  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(min-width: 1024px)"
    );

    function handleResize(event: MediaQueryListEvent) {
      if (event.matches) {
        setIsMenuOpen(false);
      }
    }

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleResize
      );
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-xl transition-colors duration-300">

      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:gap-6 lg:px-8"
      >

        {/* Personal branding */}
        <a
          href="#about"
          aria-label="Vithuran Kankatharan — Home"
          onClick={() => setIsMenuOpen(false)}
          className="shrink-0 text-2xl font-bold tracking-tight text-accent transition-colors hover:text-accent-hover"
        >
          VK.
        </a>

        {/* Desktop navigation links */}
        <ul className="hidden items-center gap-6 lg:flex">

          {navigationItems.map((item) => {
            const isActive = activeSection === item.id;

            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  aria-current={
                    isActive ? "location" : undefined
                  }
                  className={`relative whitespace-nowrap py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-accent"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {item.label}

                  {/* Active section indicator */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-1 h-0.5 origin-center rounded-full bg-accent transition-transform duration-300 ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0"
                    }`}
                  />
                </a>
              </li>
            );
          })}

        </ul>

        {/* Appearance and mobile menu controls */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">

          <ThemeToggle />

          {/* Mobile hamburger button */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() =>
              setIsMenuOpen((previous) => !previous)
            }
            aria-label={
              isMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={isMenuOpen}
            aria-controls={
              isMenuOpen ? "mobile-menu" : undefined
            }
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-surface lg:hidden"
          >
            {isMenuOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Menu size={22} aria-hidden="true" />
            )}
          </button>

        </div>

      </nav>

      {/* Mobile navigation dropdown */}
      <MobileMenu
        isOpen={isMenuOpen}
        activeSection={activeSection}
        onClose={() => setIsMenuOpen(false)}
      />

    </header>
  );
}
