import { useCallback, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft, BookOpen, Briefcase, ChevronDown, Ellipsis, FileDown, FolderKanban, Home, Mail, Moon,
  PanelLeftClose, PanelLeftOpen, PenLine, Search, Settings, Sparkles, User, type LucideIcon,
} from "lucide-react";
import profileImage from "@/assets/profile.jpg";
import { profile } from "@/config/profile";
import { personalProjects, projects } from "@/features/projects/data";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";
import { BrandMark } from "@/components/BrandMark";

/* ───────────────────────── Edit labels, badges and links here ───────────────────────── */

interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
  group: "main" | "more";
  href?: string;
  /** Opens a panel beside the sidebar instead of navigating. */
  panel?: "messages" | "settings";
  download?: string;
  badge?: number | string;
  /** Accent badge that clears once the panel has been opened. */
  unread?: boolean;
  disabled?: boolean;
  /** Foldable sub-items. */
  children?: readonly { label: string; href: string }[];
  /** Other page sections that should highlight this item while in view. */
  covers?: readonly string[];
  /** Shown in the bottom bar on phones; everything else is under "More". */
  mobile?: boolean;
}

/** Notes from me to the visitor. */
const MESSAGES = [
  { title: "Thanks for stopping by", body: "Have a look around. The healthcare case study is a good place to start." },
  { title: "Hiring for frontend?", body: "I'm open to opportunities. Tell me about the team and the product." },
  { title: "Quickest route", body: `Email ${profile.email} and it reaches me directly.` },
] as const;

const NAV_ITEMS: readonly NavItem[] = [
  { id: "top", label: "Home", icon: Home, group: "main", href: "/", mobile: true },
  { id: "about", label: "About", icon: User, group: "main", href: "/about", mobile: true },
  {
    id: "projects", label: "Projects", icon: FolderKanban, group: "main", href: "/projects", mobile: true,
    badge: projects.length + personalProjects.length,
    children: [
      { label: "Web Apps", href: "/projects" },
      { label: "UI Experiments", href: "/projects" },
      { label: "Open Source", href: profile.github },
    ],
  },
  { id: "skills", label: "Skills", icon: Sparkles, group: "main", href: "/skills", covers: ["approach", "education"], mobile: true },
  { id: "experience", label: "Experience", icon: Briefcase, group: "main", href: "/experience" },
  { id: "blog", label: "Blog", icon: BookOpen, group: "more", badge: "Soon", disabled: true },
  { id: "resume", label: "Resume", icon: FileDown, group: "more", href: profile.cv.href, download: profile.cv.fileName },
  { id: "contact", label: "Contact", icon: Mail, group: "more", panel: "messages", badge: MESSAGES.length, unread: true, mobile: true },
  { id: "settings", label: "Settings", icon: Settings, group: "more", panel: "settings" },
];

const HANDLE = "@manukaushikkkkk";

/* ────────────────────────────────────────────────────────────────────────────────────── */

const RAIL_WIDTH = 76;
const OPEN_WIDTH = 264;
const SPRING = { type: "spring", stiffness: 300, damping: 32, mass: 0.9 } as const;

const GLASS = "border border-[var(--color-sidebar-border)] bg-[var(--color-sidebar)] shadow-[var(--shadow-card)]";
const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-focus)]";
const ROW = cn("group relative flex h-11 w-full shrink-0 items-center rounded-xl text-sm font-medium text-[var(--color-ink-soft)] transition-colors", FOCUS);
const HOVER = "hover:bg-[var(--color-hover)] hover:text-[var(--color-ink)]";

type Panel = "messages" | "settings" | "more" | null;
type Variant = "desktop" | "mobile";

const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

/** Fades and slides a label in beside its icon. */
function Label({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.span initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} transition={SPRING} className={cn("min-w-0 truncate whitespace-nowrap text-left", className)}>
      {children}
    </motion.span>
  );
}

const IconBox = ({ children }: { children: ReactNode }) => <span className="relative flex w-[50px] shrink-0 items-center justify-center">{children}</span>;

export function Sidebar() {
  const activeSection = useActiveSection();
  const { theme, toggleTheme, matchSystemTheme } = useTheme();
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion() ?? false;
  const [expanded, setExpanded] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const [foldOpen, setFoldOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [read, setRead] = useState(false);
  const [tip, setTip] = useState<{ label: string; top: number } | null>(null);
  const [searchRequest, setSearchRequest] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRefs = useRef<Record<Variant, HTMLInputElement | null>>({ desktop: null, mobile: null });
  const returnFocus = useRef<HTMLElement | null>(null);

  const night = theme === "dark";
  const spring = reduceMotion ? { duration: 0 } : SPRING;
  const activeItem = NAV_ITEMS.find((item) => item.id === activeSection || item.covers?.includes(activeSection))?.id;

  const openPanel = useCallback((next: Exclude<Panel, null>) => {
    if (document.activeElement instanceof HTMLElement) returnFocus.current = document.activeElement;
    if (next === "messages") setRead(true);
    setTip(null);
    setPanel(next);
  }, []);

  const closePanel = useCallback(() => {
    setPanel(null);
    returnFocus.current?.focus({ preventScroll: true });
  }, []);

  const focusSearch = useCallback(() => {
    setTip(null);
    if (window.matchMedia("(min-width: 768px)").matches) {
      setExpanded(true);
      setPanel(null);
    } else openPanel("more");
    setSearchRequest((count) => count + 1);
  }, [openPanel]);

  useEffect(() => {
    if (!searchRequest) return;
    const variant = window.matchMedia("(min-width: 768px)").matches ? "desktop" : "mobile";
    searchRefs.current[variant]?.focus({ preventScroll: true });
  }, [searchRequest]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        focusSearch();
      } else if (event.key === "Escape") {
        if (panel) closePanel();
        else if (expanded) setExpanded(false);
        setQuery("");
        setTip(null);
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current?.contains(event.target as Node)) return;
      setPanel(null);
      setExpanded(false);
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [panel, expanded, focusSearch, closePanel]);

  /** Cross-fades the whole page between themes where the browser supports it. */
  const toggleNight = () => {
    if (reduceMotion || !document.startViewTransition) toggleTheme();
    else document.startViewTransition(() => flushSync(toggleTheme));
  };

  const showTip = (label: string, element: HTMLElement) => {
    const root = rootRef.current?.getBoundingClientRect();
    const box = element.getBoundingClientRect();
    if (root) setTip({ label, top: box.top - root.top + box.height / 2 });
  };
  const tipHandlers = (label: string, open: boolean) => open ? {} : {
    onMouseEnter: (event: { currentTarget: HTMLElement }) => showTip(label, event.currentTarget),
    onMouseLeave: () => setTip(null),
    onFocus: (event: { currentTarget: HTMLElement }) => showTip(label, event.currentTarget),
    onBlur: () => setTip(null),
  };

  const needle = query.trim().toLowerCase();
  const matches = (item: NavItem) => !needle || [item.label, ...(item.children?.map((child) => child.label) ?? [])].some((text) => text.toLowerCase().includes(needle));

  const goToFirstMatch = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Enter" || !needle) return;
    // An item's own name wins over a match in its sub-items.
    const enabled = NAV_ITEMS.filter((candidate) => !candidate.disabled);
    const item = enabled.find((candidate) => candidate.label.toLowerCase().includes(needle)) ?? enabled.find(matches);
    if (!item) return;
    setQuery("");
    if (item.panel) openPanel(item.panel);
    else if (item.download) window.location.assign(item.href!);
    else {
      setPanel(null);
      navigate(item.href!);
    }
  };

  const renderItem = (item: NavItem, open: boolean, variant: Variant) => {
    const Icon = item.icon;
    const active = panel === item.panel && item.panel ? true : !panel?.match(/messages|settings/) && activeItem === item.id;
    const unfolded = open && !!item.children && (foldOpen || !!needle);
    const badge = item.unread && read ? undefined : item.badge;
    const name = item.id === "resume" ? "Download resume" : item.disabled ? `${item.label}, coming soon` : badge !== undefined ? `${item.label}, ${badge}${item.unread ? " unread" : ""}` : item.label;

    const content = (
      <>
        {active && <motion.span layoutId={`sidebar-active-${variant}`} layoutDependency={activeItem ?? panel} transition={spring} aria-hidden className="absolute inset-0 rounded-xl bg-[var(--color-active)] ring-1 ring-inset ring-[var(--color-rule)]" />}
        <IconBox>
          <Icon aria-hidden className={cn("size-[18px]", active && "text-[var(--color-signal)]")} strokeWidth={1.75} />
          {!open && item.unread && badge !== undefined && <span aria-hidden className="absolute -top-0.5 right-2.5 size-2 rounded-full bg-[var(--color-signal)] ring-2 ring-[var(--color-sidebar)]" />}
        </IconBox>
        <AnimatePresence initial={false}>
          {open && (
            <span className="relative flex min-w-0 flex-1 items-center gap-2 pr-3">
              <Label className={cn("flex-1", active && "text-[var(--color-ink)]")}>{item.label}</Label>
              {badge !== undefined && (
                <Label className={cn("shrink-0 rounded-full px-2 py-0.5 text-[0.6875rem] font-semibold tabular-nums", item.unread ? "bg-[var(--color-signal)] text-[var(--color-on-signal)]" : "bg-[var(--color-hover)] text-[var(--color-ink-soft)]")}>{badge}</Label>
              )}
              {item.children && <ChevronDown aria-hidden className={cn("size-4 shrink-0 transition-transform duration-300", unfolded && "rotate-180")} />}
            </span>
          )}
        </AnimatePresence>
      </>
    );

    const shared = {
      className: cn(ROW, !active && !item.disabled && HOVER, item.disabled && "cursor-default opacity-55"),
      "aria-label": name,
      "aria-current": active && !item.panel ? ("location" as const) : undefined,
      ...tipHandlers(item.disabled ? `${item.label}, coming soon` : item.label, open),
    };

    let control: ReactNode;
    if (item.disabled) control = <button type="button" {...shared} aria-disabled="true">{content}</button>;
    else if (item.panel) {
      control = <button type="button" {...shared} aria-expanded={panel === item.panel} onClick={() => (panel === item.panel ? closePanel() : openPanel(item.panel!))}>{content}</button>;
    } else if (item.children && open) {
      control = (
        <button type="button" {...shared} aria-expanded={unfolded} aria-controls={`${variant}-${item.id}-sub`} onClick={() => { if (!foldOpen) navigate(item.href!); setFoldOpen(!foldOpen); }}>{content}</button>
      );
    } else {
      control = <a {...shared} href={item.href} download={item.download} onClick={() => { setPanel(null); setTip(null); }}>{content}</a>;
    }

    return (
      <li key={item.id}>
        {control}
        <AnimatePresence initial={false}>
          {unfolded && (
            <motion.ul id={`${variant}-${item.id}-sub`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={spring} className="overflow-hidden">
              {item.children!.map((child) => (
                <li key={child.label}>
                  <a
                    href={child.href}
                    onClick={() => setPanel(null)}
                    {...(child.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                    className={cn("ml-[25px] flex h-9 items-center whitespace-nowrap border-l border-[var(--color-rule)] pl-6 text-[0.8125rem] text-[var(--color-ink-soft)] transition-colors", HOVER, FOCUS, "rounded-r-lg")}
                  >
                    {child.label}
                  </a>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </li>
    );
  };

  const renderGroup = (group: NavItem["group"], title: string, open: boolean, variant: Variant) => {
    const items = NAV_ITEMS.filter((item) => item.group === group && (!open || matches(item)));
    if (!items.length) return null;
    return (
      <div>
        {/* Same height in both states, so nothing below it moves. */}
        <div className="flex h-8 items-center px-3">
          {open
            ? <Label className="text-[0.6875rem] font-semibold text-[var(--color-ink-muted)]">{title}</Label>
            : <span aria-hidden className="mx-auto h-px w-6 bg-[var(--color-rule)]" />}
        </div>
        <ul aria-label={title} className="space-y-0.5">{items.map((item) => renderItem(item, open, variant))}</ul>
      </div>
    );
  };

  const renderSearch = (open: boolean, variant: Variant) => open ? (
    <label className="flex h-11 shrink-0 items-center rounded-xl border border-[var(--color-rule)] bg-[var(--color-surface)] text-[var(--color-ink-soft)] focus-within:ring-2 focus-within:ring-[var(--color-focus)]">
      <IconBox><Search aria-hidden className="size-[18px]" strokeWidth={1.75} /></IconBox>
      <input
        ref={(node) => { searchRefs.current[variant] = node; }}
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={goToFirstMatch}
        placeholder="Search"
        aria-label="Search navigation"
        aria-keyshortcuts="Meta+K Control+K"
        className="w-full min-w-0 bg-transparent text-base text-[var(--color-ink)] outline-none placeholder:text-[var(--color-ink-muted)] md:text-sm"
      />
      <kbd className="mr-2 hidden shrink-0 rounded-md border border-[var(--color-rule)] bg-[var(--color-paper-raised)] px-1.5 py-0.5 font-sans text-[0.6875rem] md:inline">{isMac ? "⌘K" : "Ctrl K"}</kbd>
    </label>
  ) : (
    <button type="button" className={cn(ROW, HOVER)} aria-label="Search navigation" onClick={focusSearch} {...tipHandlers("Search", open)}>
      <IconBox><Search aria-hidden className="size-[18px]" strokeWidth={1.75} /></IconBox>
    </button>
  );

  const renderNight = (open: boolean) => (
    <button type="button" role="switch" aria-checked={night} aria-label="Night mode" onClick={toggleNight} className={cn(ROW, HOVER)} {...tipHandlers("Night mode", open)}>
      <IconBox><Moon aria-hidden className="size-[18px]" strokeWidth={1.75} /></IconBox>
      {open && (
        <span className="flex min-w-0 flex-1 items-center justify-between gap-2 pr-3">
          <Label>Night mode</Label>
          <span aria-hidden className={cn("flex h-6 w-10 shrink-0 rounded-full p-0.5 transition-colors duration-300", night ? "justify-end bg-[var(--color-signal)]" : "justify-start bg-[var(--color-rule)]")}>
            <motion.span layout transition={spring} className="size-5 rounded-full bg-[var(--color-surface)] shadow" />
          </span>
        </span>
      )}
    </button>
  );

  const renderProfile = (open: boolean) => (
    <div className="flex h-12 shrink-0 items-center" {...tipHandlers(profile.name, open)}>
      <IconBox><img src={profileImage} alt={open ? "" : profile.name} width={36} height={36} className="size-9 rounded-full object-cover object-[50%_30%] ring-2 ring-[var(--color-sidebar)]" /></IconBox>
      {open && (
        <span className="min-w-0 pl-1">
          <Label className="block text-sm font-semibold text-[var(--color-ink)]">{profile.name}</Label>
          <Label className="block text-xs text-[var(--color-ink-soft)]">{HANDLE}</Label>
        </span>
      )}
    </div>
  );

  const renderPanelBody = (current: Exclude<Panel, null | "more">) => (
    <>
      <div className="flex items-center gap-2 border-b border-[var(--color-rule)] pb-3">
        <button type="button" onClick={closePanel} aria-label="Back to navigation" autoFocus className={cn("flex size-11 shrink-0 items-center justify-center rounded-xl", HOVER, FOCUS)}>
          <ArrowLeft aria-hidden className="size-[18px]" strokeWidth={1.75} />
        </button>
        <h2 className="font-sans text-sm font-semibold">{current === "messages" ? "Messages" : "Settings"}</h2>
      </div>
      {current === "messages" ? (
        <>
          <ul className="divide-y divide-[var(--color-rule)] overflow-y-auto">
            {MESSAGES.map((message) => (
              <li key={message.title} className="px-1 py-3">
                <p className="text-sm font-semibold">{message.title}</p>
                <p className="mt-1 break-words text-[0.8125rem] leading-5 text-[var(--color-ink-soft)]">{message.body}</p>
              </li>
            ))}
          </ul>
          <a href="/contact" onClick={() => { setPanel(null); setExpanded(false); }} className={cn("flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--color-signal)] text-sm font-semibold text-[var(--color-on-signal)] transition-colors hover:opacity-90", FOCUS)}>
            <PenLine aria-hidden className="size-4" /> Write a message
          </a>
        </>
      ) : (
        <div className="space-y-2">
          {renderNight(true)}
          <button type="button" onClick={matchSystemTheme} className={cn(ROW, HOVER, "px-3")}>Match system appearance</button>
        </div>
      )}
    </>
  );

  const renderPanel = (current: Exclude<Panel, null | "more">, className: string) => (
    <motion.div
      key={current}
      role="dialog"
      aria-label={current === "messages" ? "Messages" : "Settings"}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={spring}
      className={cn(GLASS, "flex flex-col gap-3 rounded-3xl p-3 text-[var(--color-ink)]", className)}
    >
      {renderPanelBody(current)}
    </motion.div>
  );

  const sidePanel = panel === "messages" || panel === "settings" ? panel : null;
  const mobileItems = NAV_ITEMS.filter((item) => item.mobile);

  return (
    <div ref={rootRef}>
      {/* Tablet and up: floating rail that widens into the full sidebar. */}
      <div className="fixed bottom-4 left-4 top-4 z-40 hidden md:block">
        <motion.nav
          aria-label="Main"
          initial={false}
          animate={{ width: expanded ? OPEN_WIDTH : RAIL_WIDTH }}
          transition={spring}
          className={cn(GLASS, "flex h-full flex-col gap-1 overflow-hidden rounded-[28px] p-3")}
        >
          <a href="/" aria-label={`${profile.name}, home`} className={cn("flex h-12 shrink-0 items-center rounded-xl", FOCUS)}>
            <IconBox><span className="flex size-10 items-center justify-center rounded-xl bg-[var(--color-signal)] text-[var(--color-on-signal)]"><BrandMark className="size-7" /></span></IconBox>
            {expanded && (
              <span className="min-w-0 pl-1">
                <Label className="block text-sm font-semibold text-[var(--color-ink)]">{profile.name}</Label>
                <Label className="block text-xs text-[var(--color-ink-soft)]">Portfolio</Label>
              </span>
            )}
          </a>

          <button type="button" className={cn(ROW, HOVER)} aria-expanded={expanded} aria-label={expanded ? "Collapse sidebar" : "Expand sidebar"} onClick={() => { setExpanded(!expanded); setPanel(null); setQuery(""); setTip(null); }} {...tipHandlers("Expand sidebar", expanded)}>
            <IconBox>{expanded ? <PanelLeftClose aria-hidden className="size-[18px]" strokeWidth={1.75} /> : <PanelLeftOpen aria-hidden className="size-[18px]" strokeWidth={1.75} />}</IconBox>
            {expanded && <Label>Collapse</Label>}
          </button>
          {renderSearch(expanded, "desktop")}

          <div className="-mx-1 min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-1 [scrollbar-width:none]" onScroll={() => setTip(null)}>
            {renderGroup("main", "Main", expanded, "desktop")}
            {renderGroup("more", "More", expanded, "desktop")}
            {expanded && needle && !NAV_ITEMS.some(matches) && <p className="px-3 py-4 text-sm text-[var(--color-ink-soft)]">Nothing matches “{query.trim()}”.</p>}
          </div>

          <div className="shrink-0 space-y-1 border-t border-[var(--color-rule)] pt-2">
            {renderNight(expanded)}
            {renderProfile(expanded)}
          </div>
        </motion.nav>

        <AnimatePresence>
          {tip && !expanded && !sidePanel && (
            <motion.span key={tip.label} role="tooltip" initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -6 }} transition={spring} style={{ top: tip.top, left: RAIL_WIDTH + 10, y: "-50%" }} className="pointer-events-none absolute whitespace-nowrap rounded-lg bg-[var(--color-ink)] px-2.5 py-1.5 text-xs font-medium text-[var(--color-paper)] shadow-lg">
              {tip.label}
            </motion.span>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {sidePanel && (
            <motion.div initial={false} animate={{ left: (expanded ? OPEN_WIDTH : RAIL_WIDTH) + 12 }} exit={{ opacity: 0 }} transition={spring} className="absolute bottom-0 w-72">
              {renderPanel(sidePanel, "max-h-[min(34rem,calc(100dvh-2rem))]")}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Phones: bottom glass bar, icons only. */}
      <div className="md:hidden">
        <AnimatePresence>
          {sidePanel && renderPanel(sidePanel, "fixed inset-x-3 bottom-[5.5rem] z-40 max-h-[70dvh]")}
          {panel === "more" && (
            <motion.div key="more" role="dialog" aria-label="More" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }} transition={spring} className={cn(GLASS, "fixed inset-x-3 bottom-[5.5rem] z-40 max-h-[70dvh] space-y-1 overflow-y-auto rounded-3xl p-3 text-[var(--color-ink)]")}>
              {renderSearch(true, "mobile")}
              {renderGroup("main", "Main", true, "mobile")}
              {renderGroup("more", "More", true, "mobile")}
              {renderNight(true)}
              {renderProfile(true)}
            </motion.div>
          )}
        </AnimatePresence>

        <nav aria-label="Mobile" className={cn(GLASS, "fixed inset-x-3 bottom-3 z-40 rounded-3xl p-1.5")}>
          <ul className="flex gap-1">
            {mobileItems.map((item) => <li key={item.id} className="min-w-0 flex-1">{mobileButton(item)}</li>)}
            <li className="min-w-0 flex-1">
              <button type="button" aria-label="More" aria-expanded={panel === "more"} onClick={() => (panel === "more" ? closePanel() : openPanel("more"))} className={cn(ROW, "h-12 justify-center", panel === "more" && "bg-[var(--color-active)]")}>
                <Ellipsis aria-hidden className="size-5" strokeWidth={1.75} />
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );

  function mobileButton(item: NavItem) {
    const Icon = item.icon;
    const active = item.panel ? panel === item.panel : !panel && activeItem === item.id;
    const className = cn(ROW, "h-12 justify-center", active && "text-[var(--color-ink)]");
    const content = (
      <>
        {active && <motion.span layoutId="sidebar-active-bar" layoutDependency={activeItem ?? panel} transition={spring} aria-hidden className="absolute inset-0 rounded-xl bg-[var(--color-active)]" />}
        <span className="relative">
          <Icon aria-hidden className={cn("size-5", active && "text-[var(--color-signal)]")} strokeWidth={1.75} />
          {item.unread && !read && <span aria-hidden className="absolute -right-1 -top-0.5 size-2 rounded-full bg-[var(--color-signal)]" />}
        </span>
      </>
    );
    return item.panel ? (
      <button type="button" className={className} aria-label={item.label} aria-expanded={panel === item.panel} onClick={() => (panel === item.panel ? closePanel() : openPanel(item.panel!))}>{content}</button>
    ) : (
      <a className={className} href={item.href} aria-label={item.label} aria-current={active ? "location" : undefined} onClick={() => setPanel(null)}>{content}</a>
    );
  }
}
