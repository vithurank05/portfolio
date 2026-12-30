
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

// Custom hook for accessing theme information
export function useTheme() {
  const context = useContext(ThemeContext);

  // Ensure the hook is used inside ThemeProvider
  if (context === undefined) {
    throw new Error(
      "useTheme must be used within a ThemeProvider"
    );
  }

  return context;
}
