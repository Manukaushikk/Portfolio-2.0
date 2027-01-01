import { useEffect, useState } from "react";

const firstSigns = ["scroll", "pointerdown", "keydown"] as const;

/**
 * Says when to load the 3D engine, so it never competes with the page itself. Computers start it once
 * the page is idle. Touch devices wait for the first scroll or tap, and show the still until then.
 */
export function useSceneStart(waitsForVisitor: boolean) {
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (hasStarted) return;
    const start = () => setHasStarted(true);

    if (waitsForVisitor) {
      firstSigns.forEach((sign) => window.addEventListener(sign, start, { once: true, passive: true }));
      return () => firstSigns.forEach((sign) => window.removeEventListener(sign, start));
    }
    // Safari has no requestIdleCallback.
    if (!("requestIdleCallback" in window)) {
      const timer = setTimeout(start, 300);
      return () => clearTimeout(timer);
    }
    const request = requestIdleCallback(start, { timeout: 1500 });
    return () => cancelIdleCallback(request);
  }, [hasStarted, waitsForVisitor]);

  return hasStarted;
}
