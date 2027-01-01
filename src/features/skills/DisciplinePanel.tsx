import type { CSSProperties } from "react";
import { linkedDisciplines, type Discipline, type DisciplineId } from "./data";

interface DisciplinePanelProps {
  discipline: Discipline;
  onChoose: (id: DisciplineId) => void;
}

/** A branch diagram: a trunk grows from the discipline and reaches each tool in turn. */
export function DisciplinePanel({ discipline, onChoose }: DisciplinePanelProps) {
  return (
    <div role="tabpanel" id="skill-panel" aria-labelledby={`tab-${discipline.id}`} className="skill-panel">
      <h3 className="title">{discipline.title}</h3>
      <p className="muted">{discipline.context}</p>
      <ul className="branches" aria-label={`${discipline.title} tools`}>
        {discipline.skills.map((skill, index) => (
          <li key={skill} style={{ "--i": index } as CSSProperties}>{skill}</li>
        ))}
      </ul>
      <div className="skill-links">
        <p id="skill-links-label">Connects to</p>
        <ul aria-labelledby="skill-links-label">
          {linkedDisciplines(discipline.id).map(({ id, title }) => (
            <li key={id}><button type="button" className="link" onClick={() => onChoose(id)}>{title}</button></li>
          ))}
        </ul>
      </div>
    </div>
  );
}
