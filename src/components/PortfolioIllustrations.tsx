import type { PointerEvent, ReactNode } from "react";

interface IllustrationProps {
  className?: string;
}

function InteractiveDrawing({
  label,
  description,
  children,
  className,
}: IllustrationProps & { label: string; description: string; children: ReactNode }) {
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width * 2 - 1;
    const y = (event.clientY - bounds.top) / bounds.height * 2 - 1;
    const drawing = event.currentTarget.querySelector<SVGSVGElement>("svg");
    drawing?.style.setProperty("--art-rotate-x", `${-y * 3}deg`);
    drawing?.style.setProperty("--art-rotate-y", `${x * 4}deg`);
  };

  const resetPointer = (event: PointerEvent<HTMLDivElement>) => {
    const drawing = event.currentTarget.querySelector<SVGSVGElement>("svg");
    drawing?.style.setProperty("--art-rotate-x", "0deg");
    drawing?.style.setProperty("--art-rotate-y", "0deg");
  };

  return (
    <div className={`portfolio-art ${className ?? ""}`} onPointerMove={handlePointerMove} onPointerLeave={resetPointer}>
      <svg viewBox="0 0 260 180" role="img" aria-label={label} className="portfolio-art-drawing">
        <title>{label}</title>
        <desc>{description}</desc>
        {children}
      </svg>
    </div>
  );
}

/** Pointer-reactive isometric line drawing for the healthcare case-study preview. */
export function ArchitectureIsometric({ className }: IllustrationProps) {
  return (
    <InteractiveDrawing
      label="Isometric frontend architecture"
      description="Three connected layers represent the user interface, application state, and service integrations."
      className={className}
    >
      <g className="portfolio-art-lines">
        <path d="m130 22 92 47-92 47-92-47 92-47Z" />
        <path d="m38 69 92 47 92-47M38 83l92 47 92-47M38 97l92 47 92-47" />
        <path d="m86 46 44 22 44-22M86 60v26l44 23 44-23V60M130 68v41" />
        <path d="m104 77 26 13 26-13M104 91v16l26 13 26-13V91" />
        <circle cx="130" cy="31" r="3" />
        <circle cx="47" cy="70" r="3" />
        <circle cx="213" cy="70" r="3" />
      </g>
    </InteractiveDrawing>
  );
}

/** Small line graph showing reusable UI, state, and data connections. */
export function TechnologyGraph({ className }: IllustrationProps) {
  return (
    <InteractiveDrawing
      label="Frontend technology connection graph"
      description="Component, state, and service nodes connect around a reusable interface layer."
      className={className}
    >
      <g className="portfolio-art-lines">
        <path d="M51 95 100 47l58 19 50-31M51 95l56 47 51-76M100 47l7 95 101-44M158 66l49 32 1-63M107 142l101-44" />
        <path d="M51 95h56m0 0 51-29m0 0 52 32" className="portfolio-art-emphasis" />
        <circle cx="51" cy="95" r="12" />
        <circle cx="100" cy="47" r="9" />
        <circle cx="158" cy="66" r="12" className="portfolio-art-node-main" />
        <circle cx="208" cy="35" r="9" />
        <circle cx="107" cy="142" r="10" />
        <circle cx="208" cy="98" r="11" />
      </g>
    </InteractiveDrawing>
  );
}

/** Handshake line drawing for the direct contact action. */
export function HandshakeIllustration({ className }: IllustrationProps) {
  return (
    <InteractiveDrawing
      label="Line drawing of a handshake"
      description="Two hands meet at the center, framed by simple cuff lines."
      className={className}
    >
      <g className="portfolio-art-lines">
        <path d="m25 71 32-28 26 5 19 14-22 20-14-9-18 17-23-19Z" />
        <path d="m235 71-32-28-26 5-19 14 22 20 14-9 18 17 23-19Z" />
        <path d="m80 62 28 20c6 4 12-4 7-8l-12-11 12 8c6 4 12-4 7-8l-9-7 11 7c6 4 12-4 7-8l-9-6 11 6c6 3 11-4 6-8l-19-13-24 1" />
        <path d="m180 62-28 20c-6 4-12-4-7-8l12-11-12 8c-6 4-12-4-7-8l9-7-11 7c-6 4-12-4-7-8l9-6-11 6c-6 3-11-4-6-8l19-13 24 1" />
        <path d="m48 90 10 9m154-9-10 9M25 71l-10 13m220-13 10 13" />
      </g>
    </InteractiveDrawing>
  );
}
