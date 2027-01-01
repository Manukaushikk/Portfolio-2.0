import { Color } from "three";
import type { ThemeMode } from "@/app/themeContext";

/** Scene colours come from tokens.css, so the structure and the page can never disagree. */
const colorTokens = {
  base: "--part-base",
  accent: "--part-accent",
  warm: "--part-warm",
  key: "--light-key",
  fill: "--light-fill",
  rim: "--light-rim",
  shadow: "--scene-shadow",
} as const;

export type ScenePalette = Record<keyof typeof colorTokens, Color>;

interface Surface {
  roughness: number;
  metalness: number;
  /** Light intensities, and the strength of the ground shadow. */
  key: number;
  fill: number;
  rim: number;
  ambient: number;
  environment: number;
  shadow: number;
}

/** Light reads as matte plaster in low sun, dark as patinated metal under soft light. */
export const surfaces: Record<ThemeMode, Surface> = {
  light: { roughness: 0.85, metalness: 0, key: 2.7, fill: 0.5, rim: 0.3, ambient: 0.62, environment: 0.62, shadow: 1 },
  dark: { roughness: 0.45, metalness: 0.25, key: 2.5, fill: 0.8, rim: 1.8, ambient: 0.5, environment: 0.9, shadow: 0.8 },
};

export function readPalette(): ScenePalette {
  const styles = getComputedStyle(document.documentElement);
  const entries = Object.entries(colorTokens).map(([name, token]) => [name, new Color(styles.getPropertyValue(token).trim())]);
  return Object.fromEntries(entries) as ScenePalette;
}
