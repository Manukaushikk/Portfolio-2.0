import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sections } from "@/config/navigation";
import { profile } from "@/config/profile";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";
import { BrandMark } from "@/components/BrandMark";

export function SiteHeader() {
  const { theme, toggleTheme } = useTheme();
  const activeId = useActiveSection();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const menu = menuRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab" || !menu) return;
      const menuLinks = menu.querySelectorAll<HTMLAnchorElement>("a[href]");
      const firstLink = menuLinks[0];
      const lastLink = menuLinks[menuLinks.length - 1];
      if (event.shiftKey && document.activeElement === firstLink) {
        event.preventDefault();
        lastLink?.focus();
      } else if (!event.shiftKey && document.activeElement === lastLink) {
        event.preventDefault();
        firstLink?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    menu?.querySelector<HTMLAnchorElement>("a")?.focus();
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = previousOverflow;
      if (menu?.contains(document.activeElement)) {
        document.querySelector<HTMLButtonElement>("button[aria-controls='mobile-menu']")?.focus();
      }
    };
  }, [menuOpen]);

  const links = sections.map(({ id, label }) => (
    <li key={id}>
      <a
        href={id === "top" ? "/" : `/${id}`}
        aria-current={activeId === id ? "location" : undefined}
        onClick={() => setMenuOpen(false)}
        className={cn(
          "focus-ring block rounded-sm px-2 py-2.5 text-[0.75rem] font-medium tracking-[0.025em] transition-colors lg:py-2",
          activeId === id
            ? "text-primary"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        {label}
      </a>
    </li>
  ));

  return (
    <header className="site-header sticky top-0 z-40">
      <div className="page-shell flex min-h-16 items-center justify-between gap-4">
        <a href="/" aria-label={`${profile.name}, home`} className="focus-ring flex items-center gap-2 rounded-sm font-semibold tracking-[-0.03em]">
          <BrandMark className="size-8 text-foreground" />
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-1">{links}</ul>
          </nav>

          <a href="/contact" className="focus-ring hidden items-center gap-1 px-3 py-2 text-xs font-semibold tracking-[0.03em] lg:inline-flex">
            Let’s talk <ArrowUpRight aria-hidden className="size-3.5" />
          </a>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? <Sun aria-hidden /> : <Moon aria-hidden />}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X aria-hidden /> : <Menu aria-hidden />}
          </Button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        ref={menuRef}
        aria-label="Mobile"
        hidden={!menuOpen}
        className="mobile-menu lg:hidden"
      >
        <ul className="page-shell grid gap-y-1 py-5">{links}</ul>
      </nav>
    </header>
  );
}
