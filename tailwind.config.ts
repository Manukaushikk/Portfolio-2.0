import type { Config } from "tailwindcss";

/** Padding, margin and gap only exist in multiples of 8px: p-1 is 8px, p-2 is 16px, and so on. */
const space = {
  0: "0",
  1: "var(--space-1)",
  2: "var(--space-2)",
  3: "var(--space-3)",
  4: "var(--space-4)",
  6: "var(--space-6)",
  8: "var(--space-8)",
  12: "var(--space-12)",
};

export default {
  darkMode: ["class"],
  // The second pattern skips the numbered conflict copies iCloud leaves beside the real files.
  content: ["./index.html", "./src/**/*.{ts,tsx}", "!./src/**/* [0-9].*"],
  theme: {
    padding: space,
    margin: { ...space, auto: "auto" },
    gap: space,
    space,
    colors: {
      transparent: "transparent",
      current: "currentColor",
      bg: "var(--bg)",
      "bg-2": "var(--bg-2)",
      surface: "var(--surface)",
      fg: "var(--fg)",
      muted: "var(--muted)",
      accent: "var(--accent)",
      "accent-2": "var(--accent-2)",
      line: "var(--line)",
    },
    fontFamily: { sans: ["var(--font-sans)"] },
    borderRadius: { none: "0", sm: "var(--radius-sm)", lg: "var(--radius-lg)" },
  },
} satisfies Config;
