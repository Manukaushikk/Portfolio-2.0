import veggieDesktopDark from "@/assets/projects/veggiebites-desktop-dark.webp";
import veggieDesktopLight from "@/assets/projects/veggiebites-desktop-light.webp";
import veggieMobileDark from "@/assets/projects/veggiebites-mobile-dark.webp";
import veggieMobileLight from "@/assets/projects/veggiebites-mobile-light.webp";
import weatherDesktopDark from "@/assets/projects/weather-desktop-dark.webp";
import weatherDesktopLight from "@/assets/projects/weather-desktop-light.webp";
import weatherMobileDark from "@/assets/projects/weather-mobile-dark.webp";
import weatherMobileLight from "@/assets/projects/weather-mobile-light.webp";
import type { ThemeMode } from "@/app/themeContext";

interface ProjectBase {
  name: string;
  summary: string;
  contribution: string;
  features: readonly string[];
  technologies: readonly string[];
}

/** Private work for Chetu's clients, described only as far as the resume does. */
export interface ClientProject extends ProjectBase {
  workflow: readonly { step: string; detail: string }[];
}

export interface PersonalProject extends ProjectBase {
  /** Real captures of the live app, in both of its themes. */
  screens: Record<"desktop" | "mobile", Record<ThemeMode, string>>;
  screenAlt: string;
  liveUrl: string;
  codeUrl: string;
}

export const clientProjects: readonly ClientProject[] = [
  {
    name: "US Healthcare Claims & Dispute Resolution Platform",
    summary: "Claims teams follow each case from submission to remittance in one interface.",
    contribution: "Streamlined case handling across 4 workflow areas with reusable React components.",
    features: ["Claims data and status tracking", "Arbitration and Federal IDR modules", "Remittance review"],
    technologies: ["React 18", "TypeScript", "Redux Toolkit", "REST APIs", "Tailwind CSS"],
    workflow: [
      { step: "Claim", detail: "EDI 837" },
      { step: "Status", detail: "Tracking" },
      { step: "Dispute", detail: "Arbitration, IDR" },
      { step: "Remittance", detail: "EDI 835" },
    ],
  },
  {
    name: "AI-Powered Healthcare Management Platform",
    summary: "Admins, doctors, nurses and patients share one platform, and each sees only what their role allows.",
    contribution: "Developed a scalable platform with granular RBAC, protected routes and AI-driven patient reporting.",
    features: ["Patient management", "Data visualization", "AI report generation from EHR data"],
    technologies: ["React 18", "TypeScript", "GraphQL", "FastAPI", "AWS Cognito", "Tailwind CSS"],
    workflow: [
      { step: "Sign in", detail: "AWS Cognito" },
      { step: "Role", detail: "RBAC, 4 roles" },
      { step: "Records", detail: "EHR data" },
      { step: "Report", detail: "FastAPI services" },
    ],
  },
];

export const personalProjects: readonly PersonalProject[] = [
  {
    name: "VeggieBites",
    summary: "A vegetarian recipe finder that gets from craving to ingredient list quickly.",
    contribution: "Sole contributor, from interface to deployment.",
    features: ["Search with category and difficulty filters", "Recipe pages with ingredients and nutrition", "Light and dark themes"],
    technologies: ["React 18", "TypeScript", "Tailwind CSS", "React Router", "Vite"],
    screens: {
      desktop: { light: veggieDesktopLight, dark: veggieDesktopDark },
      mobile: { light: veggieMobileLight, dark: veggieMobileDark },
    },
    screenAlt: "VeggieBites recipe list with search, category and difficulty filters",
    liveUrl: "https://recipe-finder-dun-nu.vercel.app/",
    codeUrl: "https://github.com/Manukaushikk/Recipe-Finder",
  },
  {
    name: "Weather App",
    summary: "City weather at a glance: conditions, details and the week ahead. It runs on sample data, not a live feed.",
    contribution: "Sole contributor, from interface to deployment.",
    features: ["City search with suggestions", "Wind, pressure, visibility and UV details", "5-day forecast"],
    technologies: ["React 18", "TypeScript", "Tailwind CSS", "Vite"],
    screens: {
      desktop: { light: weatherDesktopLight, dark: weatherDesktopDark },
      mobile: { light: weatherMobileLight, dark: weatherMobileDark },
    },
    screenAlt: "Weather app showing current conditions for New York",
    liveUrl: "https://weather-app-tau-six-15.vercel.app/",
    codeUrl: "https://github.com/Manukaushikk/Weather-App-2.0",
  },
];
