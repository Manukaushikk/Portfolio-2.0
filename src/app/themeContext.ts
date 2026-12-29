import { createContext } from "react";

export type ThemeMode = "light" | "dark";

export const ThemePreferenceContext = createContext<{
  theme: ThemeMode;
  toggleTheme: () => void;
} | null>(null);
