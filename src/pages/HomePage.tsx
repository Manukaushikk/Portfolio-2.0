import { useRef } from "react";
import { Navigation } from "@/components/layout/Navigation";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { About } from "@/features/about/About";
import { Contact } from "@/features/contact/Contact";
import { Experience } from "@/features/experience/Experience";
import { Hero } from "@/features/hero/Hero";
import { Projects } from "@/features/projects/Projects";
import { Skills } from "@/features/skills/Skills";
import { useSectionNavigation } from "@/hooks/useSectionNavigation";
import { useSmoothScroll } from "@/motion/useSmoothScroll";
import { useStory } from "@/motion/useStory";
import { SceneProvider } from "@/scenes/SceneProvider";
import { StructureLayer } from "@/scenes/StructureLayer";

/** Every section, kept apart from HomePage so a change of active link does not re-render them. */
function Story() {
  const story = useRef<HTMLDivElement>(null);
  useStory(story);
  return (
    <SceneProvider>
      <StructureLayer />
      <div ref={story} className="site-frame">
        <main id="main" tabIndex={-1}>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <SiteFooter />
      </div>
    </SceneProvider>
  );
}

const story = <Story />;

export default function HomePage() {
  const scrollTo = useSmoothScroll();
  const activeId = useSectionNavigation(scrollTo);
  return (
    <>
      <button type="button" className="skip-link" onClick={() => document.getElementById("main")?.focus()}>Skip to content</button>
      <Navigation activeId={activeId} />
      {story}
    </>
  );
}
