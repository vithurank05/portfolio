
import { useEffect, useState } from "react";
import type { ReactNode } from "react";

import { ThemeContext } from "./ThemeContext";
import type { Theme, ResolvedTheme } from "../types/theme";

// Props accepted by the ThemeProvider
interface ThemeProviderProps {
  children: ReactNode;
}

// Key used to save the theme preference
const STORAGE_KEY = "portfolio-theme";

// Detect the operating system's colour preference
function getSystemTheme(): ResolvedTheme {
  return window.matchMedia("(prefers-color-scheme: dark)")
    .matches
    ? "dark"
    : "light";
}

// Retrieve the visitor's saved preference
function getInitialTheme(): Theme {
  try {
    const savedTheme = localStorage.getItem(STORAGE_KEY);

    if (
      savedTheme === "light" ||
      savedTheme === "dark" ||
      savedTheme === "system"
    ) {
      return savedTheme;
    }
  } catch {
    // Continue if browser storage is unavailable
  }

  return "system";
}

// Main theme provider component
export function ThemeProvider({
  children,
}: ThemeProviderProps) {
  // Store the visitor's theme preference
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  // Store the operating system's current theme
  const [systemTheme, setSystemTheme] =
    useState<ResolvedTheme>(getSystemTheme);

  // Determine the actual theme to display
  const resolvedTheme =
    theme === "system" ? systemTheme : theme;

  // Listen for operating system theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-color-scheme: dark)"
    );

    const handleChange = (event: MediaQueryListEvent) => {
      setSystemTheme(event.matches ? "dark" : "light");
    };

    mediaQuery.addEventListener("change", handleChange);

    // Remove the listener when the provider unmounts
    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  // Apply the resolved theme to the HTML document
  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      resolvedTheme === "dark"
    );
  }, [resolvedTheme]);

  // Save the visitor's theme preference
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Theme switching still works without storage
    }
  }, [theme]);

  // Switch between light and dark mode
  function toggleTheme() {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }

  // Make theme information available to all children
  return (
    <ThemeContext.Provider
      value={{
        theme,
        resolvedTheme,
        setTheme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
