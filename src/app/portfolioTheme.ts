import { defineTheme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral";

export const portfolioTheme = defineTheme({
  name: "manu-editorial",
  extends: neutralTheme,
  tokens: {
    "--color-background-body": ["#f8fafc", "#0b0f19"],
    "--color-background-card": ["#f1f5f9", "#0f1420"],
    "--color-background-surface": ["#ffffff", "#141b2a"],
    "--color-text-primary": ["#0f172a", "#e2e8f0"],
    "--color-text-secondary": ["#475569", "#94a3b8"],
    "--color-text-disabled": ["#475569", "#94a3b8"],
    "--color-border": ["#cbd5e1", "#334155"],
    "--color-border-emphasized": ["#94a3b8", "#475569"],
    "--color-accent": ["#9a3412", "#fb923c"],
    "--color-on-accent": ["#ffffff", "#0b0f19"],
    "--radius-container": "0.75rem",
  },
  typography: {
    body: { family: "Instrument Sans", fallbacks: "Arial, sans-serif" },
    heading: { family: "Instrument Serif", fallbacks: "Georgia, serif" },
  },
});
