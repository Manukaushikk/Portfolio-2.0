import { useCallback, useEffect, useRef } from "react";
import Lenis from "lenis";
import { MOTION_OK, ScrollTrigger, gsap } from "./gsap";

export type ScrollToElement = (element: HTMLElement, options?: { immediate?: boolean }) => void;

/**
 * Runs Lenis and ScrollTrigger from one GSAP ticker so scroll scenes stay in step.
 * With reduced motion the browser scrolls natively and jumps are instant.
 */
export function useSmoothScroll(): ScrollToElement {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add(MOTION_OK, () => {
      const lenis = new Lenis({ autoRaf: false });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      lenisRef.current = lenis;
      return () => {
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
        lenisRef.current = null;
      };
    });
    return () => media.revert();
  }, []);

  return useCallback((element, { immediate = false } = {}) => {
    const lenis = lenisRef.current;
    if (lenis) lenis.scrollTo(element, { immediate, force: true, duration: 1.1 });
    else element.scrollIntoView({ behavior: "instant" });
  }, []);
}
