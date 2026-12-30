
import { createContext } from "react";
import type { ThemeContextType } from "../types/theme";

// Create a shared context for theme management
export const ThemeContext = createContext<
  ThemeContextType | undefined
>(undefined);
