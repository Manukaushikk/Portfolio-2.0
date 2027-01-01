import { createContext } from "react";

export type ThemeMode = "light" | "dark";

/** Viewport point the new theme spreads from. */
export interface ThemeOrigin {
  x: number;
  y: number;
}

export interface ThemePreference {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode, origin?: ThemeOrigin) => void;
}

export const ThemePreferenceContext = createContext<ThemePreference | null>(null);
