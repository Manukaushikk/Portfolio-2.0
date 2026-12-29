import { useContext } from "react";
import { ThemePreferenceContext } from "@/app/themeContext";

/** Reads the saved theme and its toggle action from the application provider. */
export function useThemePreference() {
  const context = useContext(ThemePreferenceContext);
  if (!context) throw new Error("useThemePreference must be used within ThemePreferenceProvider");
  return context;
}
