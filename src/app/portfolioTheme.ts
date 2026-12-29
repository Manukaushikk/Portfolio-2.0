import { defineTheme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral";

export const portfolioTheme = defineTheme({
  name: "manu-editorial",
  extends: neutralTheme,
  tokens: {
    "--color-background-body": ["#f4f1e9", "#18211d"],
    "--color-background-card": ["#eeeae1", "#202a25"],
    "--color-background-surface": ["#f8f6f0", "#202a25"],
    "--color-text-primary": ["#17201c", "#f2eee5"],
    "--color-text-secondary": ["#4f5953", "#c4c1b7"],
    "--color-text-disabled": ["#626b65", "#aaa99f"],
    "--color-border": ["#c4c8c0", "#424c46"],
    "--color-border-emphasized": ["#8d968d", "#626d65"],
    "--color-accent": ["#b53c26", "#ec765e"],
    "--color-on-accent": ["#f8f6f0", "#18211d"],
    "--radius-container": "0.2rem",
  },
  typography: {
    body: { family: "Instrument Sans", fallbacks: "Arial, sans-serif" },
    heading: { family: "Instrument Serif", fallbacks: "Georgia, serif" },
  },
});
