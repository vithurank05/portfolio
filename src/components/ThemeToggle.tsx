
import { Sun, Moon, Monitor } from "lucide-react";

import { useTheme } from "../hooks/useTheme";
import type { Theme } from "../types/theme";

// Available theme options
const themeOptions = [
  {
    value: "light",
    label: "Light mode",
    icon: Sun,
  },
  {
    value: "dark",
    label: "Dark mode",
    icon: Moon,
  },
  {
    value: "system",
    label: "System theme",
    icon: Monitor,
  },
] as const;

// Reusable theme selector component
export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div
      role="group"
      aria-label="Colour theme"
      className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface p-1 transition-colors duration-300"
    >
      {themeOptions.map((option) => {
        const Icon = option.icon;
        const isActive = theme === option.value;

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => setTheme(option.value as Theme)}
            aria-label={option.label}
            aria-pressed={isActive}
            title={option.label}
            className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-md transition-all duration-200 ${
              isActive
                ? "bg-background text-accent shadow-sm"
                : "text-muted hover:bg-background hover:text-foreground"
            }`}
          >
            <Icon size={18} aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
