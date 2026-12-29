import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { sections, type SectionId } from "@/config/navigation";

const findActiveSection = (): SectionId => {
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  if (atBottom) return sections[sections.length - 1].id;

  const marker = window.innerHeight / 3;
  let active: SectionId = sections[0].id;
  for (const { id } of sections) {
    const element = document.getElementById(id);
    if (element && element.getBoundingClientRect().top <= marker) active = id;
  }
  return active;
};

/** Tracks the visible section and maps section navigation to clean, history-aware paths. */
export function useActiveSection() {
  const [activeId, setActiveId] = useState<SectionId>(sections[0].id);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const sectionId = location.pathname.split("/").filter(Boolean)[0] as SectionId | undefined;
    const isSectionPath = sections.some(({ id }) => id === sectionId);
    const legacyHashId = window.location.hash.slice(1) as SectionId;
    if (!isSectionPath && sections.some(({ id }) => id === legacyHashId)) {
      navigate(legacyHashId === "top" ? "/" : `/${legacyHashId}`, { replace: true });
    }

    const targetId: SectionId = isSectionPath && sectionId
      ? sectionId
      : sections.some(({ id }) => id === legacyHashId) ? legacyHashId : "top";
    const state = location.state as { scrollTarget?: string } | null;
    const target = document.getElementById(state?.scrollTarget ?? targetId);
    const jumpToTarget = () => target?.scrollIntoView({ behavior: "instant" });
    jumpToTarget();
    if (target) void document.fonts.ready.then(jumpToTarget);
    setActiveId(targetId);

    const navigateOnSectionLink = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const targetElement = event.target;
      if (!(targetElement instanceof Element)) return;
      const anchor = targetElement.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || anchor.target || anchor.hasAttribute("download")) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || url.search || url.hash) return;
      const id = url.pathname === "/" ? "top" : url.pathname.replace(/^\/+|\/+$/g, "") as SectionId;
      if (!sections.some((section) => section.id === id)) return;
      event.preventDefault();
      navigate(id === "top" ? "/" : `/${id}`, {
        state: anchor.dataset.scrollTarget ? { scrollTarget: anchor.dataset.scrollTarget } : null,
      });
    };
    document.addEventListener("click", navigateOnSectionLink);

    let frame = 0;
    const update = () => {
      frame = 0;
      const next = findActiveSection();
      setActiveId(next);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      document.removeEventListener("click", navigateOnSectionLink);
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, [location.key, location.pathname, location.state, navigate]);

  return activeId;
}
