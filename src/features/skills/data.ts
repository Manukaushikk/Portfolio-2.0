export const disciplineIds = ["frontend", "ui", "state", "api", "security", "quality", "tools"] as const;
export type DisciplineId = (typeof disciplineIds)[number];

export interface Discipline {
  id: DisciplineId;
  title: string;
  /** What this looked like in practice, from the resume. */
  context: string;
  skills: readonly string[];
}

export const disciplines: readonly Discipline[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    context: "Five business modules of US healthcare applications, delivered with React and TypeScript.",
    skills: ["React 18", "Next.js", "TypeScript", "JavaScript (ES6+)", "Hooks and custom hooks", "React Router", "Code splitting", "Lazy loading"],
  },
  {
    id: "ui",
    title: "UI Development",
    context: "Thirty UI designs turned into responsive, accessible screens from shared components, forms and dashboards.",
    skills: ["HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Responsive web design", "Form validation"],
  },
  {
    id: "state",
    title: "State Management",
    context: "Claims, remittance and patient data kept consistent across four modules.",
    skills: ["Redux Toolkit", "RTK Query", "Context API"],
  },
  {
    id: "api",
    title: "API Integration",
    context: "Ten REST and GraphQL endpoints connected, plus FastAPI services that generate patient reports.",
    skills: ["REST APIs", "GraphQL", "Axios", "FastAPI integration", "EDI 837 claims", "EDI 835 remittance"],
  },
  {
    id: "security",
    title: "Authentication and Security",
    context: "Protected health information for 500 users, each seeing only what their role allows: admin, doctor, nurse or patient.",
    skills: ["AWS Cognito", "AWS Amplify", "JWT", "RBAC", "Protected routes", "HIPAA compliance", "PHI protection"],
  },
  {
    id: "quality",
    title: "Testing and Quality",
    context: "Twenty compatibility and accessibility defects resolved, with releases shipped alongside QA.",
    skills: ["Cross-browser fixes", "Accessibility fixes", "Error boundaries", "QA collaboration"],
  },
  {
    id: "tools",
    title: "Development Tools",
    context: "Daily version control and team delivery in Agile/Scrum.",
    skills: ["Git", "GitHub", "Vite", "Agile/Scrum"],
  },
];

/** Disciplines that meet in the same piece of work. Drawn as beams in the 3D structure and as links in the panel. */
export const disciplineLinks: readonly (readonly [DisciplineId, DisciplineId])[] = [
  ["frontend", "ui"],
  ["frontend", "state"],
  ["frontend", "security"],
  ["state", "api"],
  ["api", "security"],
  ["ui", "quality"],
  ["quality", "tools"],
  ["frontend", "tools"],
];

export const linkedDisciplines = (id: DisciplineId): readonly Discipline[] =>
  disciplines.filter((item) => disciplineLinks.some((link) => item.id !== id && link.includes(id) && link.includes(item.id)));
