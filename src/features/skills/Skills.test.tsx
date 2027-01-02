import { cleanup, createEvent, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ThemePreferenceProvider } from "@/app/theme";
import { SceneProvider } from "@/scenes/SceneProvider";
import { Skills } from "./Skills";
import { disciplines } from "./data";

let isWide = true;
const selected = () => screen.getByRole("tab", { selected: true });
/** Presses a key on the selected tab and says whether the browser's own action was cancelled. */
function press(key: string, modifiers = {}) {
  const event = createEvent.keyDown(selected(), { key, ...modifiers });
  fireEvent(selected(), event);
  return event.defaultPrevented;
}

describe("skill tabs", () => {
  beforeEach(() => {
    isWide = true;
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query.includes("min-width") && isWide, addEventListener: () => {}, removeEventListener: () => {},
    }));
    vi.stubGlobal("IntersectionObserver", class { observe() {} disconnect() {} });
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });
  const renderSkills = () => render(<ThemePreferenceProvider><SceneProvider><Skills /></SceneProvider></ThemePreferenceProvider>);

  it("moves with the arrow, Home and End keys, and wraps at both ends", () => {
    renderSkills();
    const first = disciplines[0].title;
    const last = disciplines[disciplines.length - 1].title;
    for (const [key, expected] of [["ArrowUp", last], ["ArrowDown", first], ["End", last], ["ArrowRight", first], ["ArrowLeft", last], ["Home", first]]) {
      expect(press(key)).toBe(true);
      expect(selected().textContent, key).toBe(expected);
      expect(document.activeElement).toBe(selected());
    }
    expect(screen.getByRole("tabpanel").getAttribute("aria-labelledby")).toBe(selected().id);
  });

  it.each(["altKey", "metaKey", "ctrlKey"])("leaves browser shortcuts such as Back alone (%s)", (modifier) => {
    renderSkills();
    expect(press("ArrowLeft", { [modifier]: true })).toBe(false);
    expect(selected().textContent).toBe(disciplines[0].title);
  });

  it.each([[true, "vertical"], [false, "horizontal"]])("announces the direction the tabs run in (wide: %s)", (wide, direction) => {
    isWide = wide;
    renderSkills();
    expect(screen.getByRole("tablist").getAttribute("aria-orientation")).toBe(direction);
  });
});
