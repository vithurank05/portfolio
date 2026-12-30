
// Available theme preferences
export type Theme = "light" | "dark" | "system";

// The actual theme displayed on the website
export type ResolvedTheme = "light" | "dark";

// Information shared through React Context
export interface ThemeContextType {
  theme: Theme;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}
