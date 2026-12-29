import { useEffect, useState, type ReactNode } from "react";
import { ThemePreferenceContext, type ThemeMode } from "@/app/themeContext";
const STORAGE_KEY = "theme";

function getStoredTheme(): ThemeMode | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
}

const readTheme = (): ThemeMode => getStoredTheme()
  ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

export function ThemePreferenceProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(readTheme);
  const [hasPreference, setHasPreference] = useState(() => getStoredTheme() !== null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const followSystem = (event: MediaQueryListEvent) => {
      if (!hasPreference) setTheme(event.matches ? "dark" : "light");
    };
    media.addEventListener("change", followSystem);
    return () => media.removeEventListener("change", followSystem);
  }, [hasPreference]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.dataset.theme = theme;
    if (hasPreference) {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch {
        // The choice remains active for this visit when storage is unavailable.
      }
    }
  }, [hasPreference, theme]);

  const toggleTheme = () => {
    setHasPreference(true);
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };
  const matchSystemTheme = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Nothing was stored.
    }
    setHasPreference(false);
    setTheme(window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  };
  return <ThemePreferenceContext.Provider value={{ theme, toggleTheme, matchSystemTheme }}>{children}</ThemePreferenceContext.Provider>;
}
