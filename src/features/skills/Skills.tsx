import { useCallback, useRef, useState, type KeyboardEvent } from "react";
import { Section, SectionHeader } from "@/components/Section";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { Stage } from "@/scenes/Stage";
import { useScene } from "@/scenes/sceneContext";
import { DisciplinePanel } from "./DisciplinePanel";
import { disciplines, type DisciplineId } from "./data";

const keySteps: Readonly<Record<string, (index: number) => number>> = {
  ArrowDown: (index) => index + 1,
  ArrowRight: (index) => index + 1,
  ArrowUp: (index) => index - 1,
  ArrowLeft: (index) => index - 1,
  Home: () => 0,
  End: () => disciplines.length - 1,
};

/** Tabs for seven disciplines. The choice also lights up the matching tower and bridges in the 3D structure. */
export function Skills() {
  const [activeId, setActiveId] = useState<DisciplineId>(disciplines[0].id);
  const tabs = useRef<HTMLDivElement>(null);
  const { discipline } = useScene();
  /** The tabs are a row on phones and a list from tablet up, as in styles/controls.css. */
  const isList = useMediaQuery("(min-width: 768px)");

  const choose = useCallback((id: DisciplineId) => {
    discipline.current = id;
    setActiveId(id);
  }, [discipline]);

  const handleKeyDown = (event: KeyboardEvent) => {
    const step = keySteps[event.key];
    // With a modifier these keys belong to the browser: Alt or Cmd with an arrow goes back a page.
    if (!step || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    const index = step(disciplines.findIndex(({ id }) => id === activeId));
    const next = disciplines[(index + disciplines.length) % disciplines.length];
    choose(next.id);
    tabs.current?.querySelector<HTMLElement>(`#tab-${next.id}`)?.focus();
  };

  const active = disciplines.find(({ id }) => id === activeId) ?? disciplines[0];

  return (
    <Section id="skills">
      <SectionHeader id="skills" title="Seven disciplines that work as one" description="Choose a discipline to see the tools behind it and the work it connects to." />
      <div className="skills-grid">
        <div ref={tabs} role="tablist" aria-label="Disciplines" aria-orientation={isList ? "vertical" : "horizontal"} className="skill-tabs" onKeyDown={handleKeyDown}>
          {disciplines.map(({ id, title }) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={id === activeId}
              aria-controls="skill-panel"
              tabIndex={id === activeId ? 0 : -1}
              onClick={() => choose(id)}
            >
              {title}
            </button>
          ))}
        </div>
        <Stage id="skills" className="skills-stage" />
        <DisciplinePanel key={active.id} discipline={active} onChoose={choose} />
      </div>
    </Section>
  );
}
