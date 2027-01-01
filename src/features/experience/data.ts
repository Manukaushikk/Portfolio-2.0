export interface Highlight {
  /** The short fact that leads the row. */
  lead: string;
  text: string;
}

export interface Role {
  company: string;
  position: string;
  start: { label: string; iso: string };
  end: { label: string; iso?: string };
  location: string;
  highlights: readonly Highlight[];
  technologies: readonly string[];
}

/** Employment history, as stated in public/pdfs/Manu_CV.pdf. */
export const roles: readonly Role[] = [
  {
    company: "Chetu, Inc.",
    position: "Software Developer (React.js)",
    start: { label: "September 2024", iso: "2024-09" },
    end: { label: "Present" },
    location: "Noida, India",
    highlights: [
      { lead: "5 business modules", text: "Claims Management, Arbitration, TDI, Federal IDR and CMS, delivered for enterprise US healthcare applications with React.js and TypeScript." },
      { lead: "500 users, 4 roles", text: "Protected health information secured for admins, doctors, nurses and patients with HIPAA-compliant RBAC, protected routes and AWS Cognito authentication." },
      { lead: "30 UI designs", text: "Built as responsive, accessible interfaces with reusable components, forms and dashboards in Tailwind CSS and Bootstrap." },
      { lead: "10 endpoints", text: "REST and GraphQL integrated with Axios and RTK Query, reducing manual data handling in 4 modules. State lives in Redux Toolkit and the Context API." },
      { lead: "EDI 837 and 835", text: "React interfaces for claims data, status tracking and remittance review." },
      { lead: "AI patient reporting", text: "FastAPI-based AI services connected to EHR data, with patient management, data visualization and report generation." },
      { lead: "Agile/Scrum", text: "Enhancements shipped with backend and QA teams." },
    ],
    technologies: ["React 18", "TypeScript", "Redux Toolkit", "RTK Query", "GraphQL", "AWS Cognito", "AWS Amplify", "RBAC", "Tailwind CSS", "Bootstrap"],
  },
  {
    company: "Chetu, Inc.",
    position: "Software Engineer Intern",
    start: { label: "April 2024", iso: "2024-04" },
    end: { label: "September 2024", iso: "2024-09" },
    location: "Noida, India",
    highlights: [
      { lead: "15 components", text: "Reusable React.js components that increased UI reuse across 3 product teams." },
      { lead: "20 defects", text: "Compatibility and accessibility issues resolved for more consistent behaviour across browsers." },
    ],
    technologies: ["React.js", "JavaScript", "HTML5", "CSS3", "Git", "GitHub"],
  },
];
