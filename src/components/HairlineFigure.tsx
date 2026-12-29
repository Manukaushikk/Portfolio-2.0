import { useEffect, useRef } from "react";
// The vanilla entry tree-shakes per figure; "/react" would bundle every figure.
import type { Figure, HairlineOptions } from "@lucasmarkes/hairline";

interface HairlineFigureProps {
  figure: (element: HTMLElement, options?: HairlineOptions) => Figure;
  label: string;
  className?: string;
}

export function HairlineFigure({ figure, label, className }: HairlineFigureProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const instance = figure(ref.current, { label });
    return () => instance.destroy();
  }, [figure, label]);

  return <div ref={ref} className={className} />;
}
