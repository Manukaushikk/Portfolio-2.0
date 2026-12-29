import { createContext } from "react";

export type ThemeMode = "light" | "dark";

export const ThemePreferenceContext = createContext<{
  theme: ThemeMode;
  toggleTheme: () => void;
  /** Forgets the saved choice and follows the operating system again. */
  matchSystemTheme: () => void;
} | null>(null);
