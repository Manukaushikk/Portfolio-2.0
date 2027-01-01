/** Page sections in reading order. Each one is also a clean URL: "/", "/about", "/skills" and so on. */
export const sections = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

export const isSectionId = (value: string | undefined): value is SectionId =>
  sections.some(({ id }) => id === value);

export const sectionPath = (id: SectionId) => (id === "top" ? "/" : `/${id}`);

/** Addresses used by earlier versions of the site, and where their content lives now. */
export const retiredPaths: Readonly<Record<string, SectionId>> = {
  approach: "about",
  education: "experience",
};
