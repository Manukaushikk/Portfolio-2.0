import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ThemePreferenceProvider } from "@/app/theme";
import { ThemeSwitch } from "@/components/ThemeSwitch";

let notifySystemChange: (isDark: boolean) => void;

function mockSystemTheme(isDark: boolean) {
  const listeners = new Set<(event: MediaQueryListEvent) => void>();
  notifySystemChange = (matches) => listeners.forEach((listener) => listener({ matches } as MediaQueryListEvent));
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query.includes("dark") && isDark,
    addEventListener: (_: string, listener: (event: MediaQueryListEvent) => void) => listeners.add(listener),
    removeEventListener: (_: string, listener: (event: MediaQueryListEvent) => void) => listeners.delete(listener),
  }));
}

const renderSwitch = () => render(<ThemePreferenceProvider><ThemeSwitch /></ThemePreferenceProvider>);
const isDark = () => document.documentElement.classList.contains("dark");

describe("theme preference", () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it.each([[true, "Dark theme"], [false, "Light theme"]])("follows the system on a first visit (dark: %s)", (systemDark, label) => {
    mockSystemTheme(systemDark);
    renderSwitch();
    expect(isDark()).toBe(systemDark);
    expect(screen.getByRole<HTMLInputElement>("radio", { name: label }).checked).toBe(true);
    expect(localStorage.getItem("theme")).toBeNull();
  });

  it("saves a choice, and keeps it when the system changes", () => {
    mockSystemTheme(false);
    renderSwitch();
    fireEvent.click(screen.getByRole("radio", { name: "Dark theme" }));
    expect(isDark()).toBe(true);
    expect(localStorage.getItem("theme")).toBe("dark");
    act(() => notifySystemChange(false));
    expect(isDark()).toBe(true);
  });

  it("keeps following the system until a choice is made", () => {
    mockSystemTheme(false);
    renderSwitch();
    act(() => notifySystemChange(true));
    expect(isDark()).toBe(true);
  });

  it("prefers a saved choice over the system", () => {
    localStorage.setItem("theme", "light");
    mockSystemTheme(true);
    renderSwitch();
    expect(isDark()).toBe(false);
  });

  it("stays quiet when a quick second choice cuts the first reveal short", async () => {
    mockSystemTheme(false);
    document.startViewTransition = ((update: () => void) => {
      update();
      return { ready: Promise.reject(new DOMException("Transition was skipped", "AbortError")) };
    }) as unknown as typeof document.startViewTransition;
    renderSwitch();
    fireEvent.click(screen.getByRole("radio", { name: "Dark theme" }));
    Reflect.deleteProperty(document, "startViewTransition");
    // Vitest fails the run if nothing handles the rejection by now.
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(isDark()).toBe(true);
  });
});
