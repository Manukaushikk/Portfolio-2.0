import { useId, type ChangeEvent } from "react";
import { Moon, Sun } from "lucide-react";
import type { ThemeMode } from "@/app/themeContext";
import { useThemePreference } from "@/hooks/useThemePreference";

const options: readonly { value: ThemeMode; label: string; icon: typeof Sun }[] = [
  { value: "light", label: "Light theme", icon: Sun },
  { value: "dark", label: "Dark theme", icon: Moon },
];

/** Two native radios, so arrow keys, focus and screen readers work without extra code. */
export function ThemeSwitch() {
  const { theme, setTheme } = useThemePreference();
  const name = useId();

  const handleChange = (event: ChangeEvent<HTMLInputElement>, value: ThemeMode) => {
    const bounds = event.currentTarget.parentElement!.getBoundingClientRect();
    setTheme(value, { x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 });
  };

  return (
    <fieldset className="theme-switch" data-theme-value={theme}>
      <legend className="sr-only">Colour theme</legend>
      {options.map(({ value, label, icon: Icon }) => (
        <label key={value} title={label}>
          <input type="radio" name={name} value={value} checked={theme === value} onChange={(event) => handleChange(event, value)} className="sr-only" />
          <Icon aria-hidden />
          <span className="sr-only">{label}</span>
        </label>
      ))}
    </fieldset>
  );
}
