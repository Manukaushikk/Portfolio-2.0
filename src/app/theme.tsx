import { useEffect, useState, type ReactNode } from "react";
import { ThemePreferenceContext, type ThemeMode } from "@/app/themeContext";
const STORAGE_KEY = "theme";

const readTheme = (): ThemeMode =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";

export function ThemePreferenceProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(readTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.dataset.theme = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // The preference remains active for this visit when storage is unavailable.
    }
  }, [theme]);

  const toggleTheme = () => setTheme((current) => (current === "dark" ? "light" : "dark"));
  return <ThemePreferenceContext.Provider value={{ theme, toggleTheme }}>{children}</ThemePreferenceContext.Provider>;
}
