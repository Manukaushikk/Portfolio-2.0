import veggieBites from "@/assets/veggiebites.jpg";
import weatherApp from "@/assets/weather-app.jpg";

export interface Project {
  name: string;
  summary: string;
  technologies: readonly string[];
}

export interface PersonalProject extends Project {
  image: string;
  imageAlt: string;
  liveUrl: string;
  codeUrl: string;
}

export const projects: readonly Project[] = [
  {
    name: "US Healthcare Claims & Dispute Resolution Platform",
    summary: "Delivered frontend work across Claims Management, Arbitration, TDI, Federal IDR, and CMS modules. Built reusable interfaces for claims data, status tracking, and EDI 837 / EDI 835 workflows.",
    technologies: ["React.js", "TypeScript", "Redux Toolkit", "RTK Query", "REST APIs", "Tailwind CSS", "Bootstrap"],
  },
  {
    name: "AI-Powered Healthcare Management Platform",
    summary: "Integrated FastAPI-based AI services with EHR data to support patient management, data visualization, and report generation. Implemented AWS Cognito authentication, protected routes, and role-based access for four user roles.",
    technologies: ["React.js", "TypeScript", "GraphQL", "FastAPI", "AWS Cognito", "RBAC", "Tailwind CSS"],
  },
];

export const personalProjects: readonly PersonalProject[] = [
  {
    name: "VeggieBites",
    summary: "Vegetarian recipe finder with smart filtering, detailed recipe pages, nutritional information, and light and dark themes.",
    technologies: ["React 18", "TypeScript", "Tailwind CSS", "Vite", "React Router"],
    image: veggieBites,
    imageAlt: "VeggieBites recipe list with category and difficulty filters",
    liveUrl: "https://recipe-finder-dun-nu.vercel.app/",
    codeUrl: "https://github.com/Manukaushikk/Recipe-Finder",
  },
  {
    name: "Weather App",
    summary: "Responsive weather app with city search, mock current conditions, a 5-day forecast, and light and dark themes.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    image: weatherApp,
    imageAlt: "Weather app showing city search and current conditions for New York",
    liveUrl: "https://weather-app-tau-six-15.vercel.app/",
    codeUrl: "https://github.com/Manukaushikk/Weather-App-2.0",
  },
];
