import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { ThemePreferenceContext, type ThemeMode, type ThemeOrigin } from "@/app/themeContext";

const STORAGE_KEY = "theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function readStoredTheme(): ThemeMode | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
}

const readInitialTheme = (): ThemeMode =>
  readStoredTheme() ?? (window.matchMedia(DARK_QUERY).matches ? "dark" : "light");

/** Mirrors what the inline script in index.html does before first paint. */
function applyTheme(theme: ThemeMode) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  const background = getComputedStyle(root).getPropertyValue("--bg").trim();
  if (background) document.querySelector('meta[name="theme-color"]')?.setAttribute("content", background);
}

/** Owns the theme: follows the operating system until the visitor chooses, then remembers the choice. */
export function ThemePreferenceProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(readInitialTheme);

  useEffect(() => applyTheme(theme), [theme]);

  useEffect(() => {
    const media = window.matchMedia(DARK_QUERY);
    const followSystem = (event: MediaQueryListEvent) => {
      if (!readStoredTheme()) setThemeState(event.matches ? "dark" : "light");
    };
    media.addEventListener("change", followSystem);
    return () => media.removeEventListener("change", followSystem);
  }, []);

  const setTheme = useCallback((next: ThemeMode, origin?: ThemeOrigin) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The choice still applies to this visit when storage is unavailable.
    }

    const commit = () => {
      flushSync(() => setThemeState(next));
      applyTheme(next);
    };
    if (!origin || !document.startViewTransition || window.matchMedia(REDUCED_QUERY).matches) {
      commit();
      return;
    }
    // index.css grows a circle from this point to reveal the new theme.
    const root = document.documentElement;
    root.style.setProperty("--reveal-x", `${origin.x}px`);
    root.style.setProperty("--reveal-y", `${origin.y}px`);
    // A second choice during the reveal cuts the first one short. The theme still changes, so that is not an error.
    document.startViewTransition(commit).ready.catch(() => {});
  }, []);

  const value = useMemo(() => ({ theme, setTheme }), [theme, setTheme]);
  return <ThemePreferenceContext.Provider value={value}>{children}</ThemePreferenceContext.Provider>;
}
