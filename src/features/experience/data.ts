export interface Role {
  company: string;
  position: string;
  duration: string;
  location: string;
  highlights: readonly string[];
}

export const roles: readonly Role[] = [
  {
    company: "Chetu, Inc.",
    position: "Software Developer (React.js)",
    duration: "September 2024 – Present",
    location: "Noida, India",
    highlights: [
      "Delivered 5 business modules of enterprise US healthcare applications (Claims Management, Arbitration, TDI, Federal IDR, CMS) with React.js and TypeScript.",
      "Supported EDI 837 claim and EDI 835 remittance workflows by creating React interfaces for claims data, status tracking, and remittance review.",
      "Standardized UI development by implementing 30 UI designs as responsive, accessible interfaces with reusable components, forms, and dashboards in Tailwind CSS and Bootstrap.",
      "Reduced manual data handling in 4 modules by integrating 10 REST and GraphQL endpoints with Axios and RTK Query, and managing state with Redux Toolkit and the Context API.",
      "Secured protected health information (PHI) for 500 users across 4 roles (admin, doctor, nurse, patient) by applying HIPAA-compliant RBAC, protected routes, and AWS Cognito authentication.",
      "Enabled AI-driven patient reporting from EHR data by integrating FastAPI-based AI services and adding patient management, data visualization, and report generation features.",
      "Shipped enhancements by collaborating with backend and QA teams in Agile/Scrum.",
    ],
  },
  {
    company: "Chetu, Inc.",
    position: "Software Engineer Intern",
    duration: "April 2024 – September 2024",
    location: "Noida, India",
    highlights: [
      "Increased UI reuse across 3 product teams by authoring 15 reusable components with React.js, JavaScript, HTML5, and CSS3.",
      "Improved cross-browser consistency by resolving 20 compatibility and accessibility defects, using Git and GitHub.",
    ],
  },
];
