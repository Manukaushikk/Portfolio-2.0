import type { RefObject } from "react";
import { MOTION_OK, ScrollTrigger, gsap, useGSAP } from "./gsap";

/**
 * Scroll motion for the page. Headings rise from behind an edge, blocks settle in once, and the
 * layers of a project image slide at different speeds. With reduced motion everything stays put.
 */
export function useStory(scope: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.utils.toArray<HTMLElement>("[data-heading]").forEach((heading) => {
        gsap.from(heading, {
          yPercent: 105,
          duration: 0.9,
          ease: "power4.out",
          scrollTrigger: { trigger: heading.parentElement, start: "top 88%", once: true },
        });
      });

      ScrollTrigger.batch("[data-reveal]", {
        start: "top 90%",
        once: true,
        onEnter: (blocks) => gsap.fromTo(blocks,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.07, clearProps: "transform,opacity" }),
      });

      gsap.utils.toArray<HTMLElement>("[data-depth]").forEach((layer) => {
        const shift = Number(layer.dataset.depth);
        gsap.fromTo(layer, { y: shift }, {
          y: -shift,
          ease: "none",
          scrollTrigger: { trigger: layer.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    });

    // Web fonts change heights, which moves every trigger point.
    void document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, { scope });
}
