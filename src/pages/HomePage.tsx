import { SiteFooter } from "@/components/layout/SiteFooter";
import { Sidebar } from "@/components/layout/Sidebar";
import { Contact } from "@/features/contact/Contact";
import { About } from "@/features/about/About";
import { Approach } from "@/features/approach/Approach";
import { Education } from "@/features/education/Education";
import { Experience } from "@/features/experience/Experience";
import { Hero } from "@/features/hero/Hero";
import { Projects } from "@/features/projects/Projects";
import { Skills } from "@/features/skills/Skills";

export default function HomePage() {
  return (
    <>
      <a href="/" data-scroll-target="main" className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:absolute focus:left-4 focus:top-4">
        Skip to content
      </a>
      <div aria-hidden className="site-backdrop" />
      <Sidebar />
      <div className="site-frame">
        <div className="site-sheet">
          <main id="main">
            <Hero />
            <About />
            <Experience />
            <Projects />
            <Skills />
            <Approach />
            <Education />
            <Contact />
          </main>
          <SiteFooter />
        </div>
      </div>
    </>
  );
}
