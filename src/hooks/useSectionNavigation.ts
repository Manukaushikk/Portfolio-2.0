import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { isSectionId, sectionPath, sections, type SectionId } from "@/config/navigation";
import type { ScrollToElement } from "@/motion/useSmoothScroll";

/** The last section whose top has passed a third of the way down the screen. */
function findVisibleSection(): SectionId {
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  if (atBottom) return sections[sections.length - 1].id;
  const marker = window.innerHeight / 3;
  return sections.reduce<SectionId>((visible, { id }) => {
    const element = document.getElementById(id);
    return element && element.getBoundingClientRect().top <= marker ? id : visible;
  }, sections[0].id);
}

/**
 * Connects clean section URLs ("/about") to scroll position and reports the section in view.
 * The first load jumps into place; links followed on the page glide there.
 */
export function useSectionNavigation(scrollTo: ScrollToElement): SectionId {
  const [activeId, setActiveId] = useState<SectionId>(sections[0].id);
  const location = useLocation();
  const navigate = useNavigate();
  const firstKey = useRef(location.key);

  useEffect(() => {
    // Links shared from earlier versions used "/#about".
    const hashId = location.hash.slice(1);
    if (isSectionId(hashId)) {
      firstKey.current = "";
      void navigate(sectionPath(hashId), { replace: true });
      return;
    }

    const pathId = location.pathname.replace(/^\/+|\/+$/g, "");
    const target = document.getElementById(isSectionId(pathId) ? pathId : "top");
    if (!target) return;

    if (location.key === firstKey.current) {
      if (target.id === "top") return;
      const jump = () => scrollTo(target, { immediate: true });
      jump();
      // Late fonts can change heights above the target.
      let isCurrent = true;
      void document.fonts.ready.then(() => { if (isCurrent) jump(); });
      return () => { isCurrent = false; };
    }
    scrollTo(target);
    target.focus({ preventScroll: true });
  }, [location.key, location.hash, location.pathname, navigate, scrollTo]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setActiveId(findVisibleSection());
    };
    const schedule = () => { frame ||= requestAnimationFrame(update); };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return activeId;
}
