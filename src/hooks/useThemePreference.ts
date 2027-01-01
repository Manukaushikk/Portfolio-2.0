import { useContext } from "react";
import { ThemePreferenceContext } from "@/app/themeContext";

/** Reads the current theme and the action that changes it. */
export function useThemePreference() {
  const context = useContext(ThemePreferenceContext);
  if (!context) throw new Error("useThemePreference must be used within ThemePreferenceProvider");
  return context;
}
