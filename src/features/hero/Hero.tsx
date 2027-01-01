import { ArrowDown, Download } from "lucide-react";
import { ContactLinks } from "@/components/ContactLinks";
import { Button } from "@/components/ui/button";
import { profile } from "@/config/profile";
import { Stage } from "@/scenes/Stage";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" tabIndex={-1} className="hero">
      <div className="shell hero-grid">
        <h1 id="hero-title" className="hero-name"><span>Manu</span> <span>Kaushik</span></h1>
        <div className="hero-copy">
          <p className="hero-titles">{profile.titles.join(" | ")}</p>
          <p className="hero-headline">Engineering digital experiences with precision.</p>
          <p className="hero-lede">Building scalable, accessible and thoughtfully designed web applications through modern frontend engineering.</p>
          <div className="hero-actions">
            <Button label="View My Work" icon={<ArrowDown aria-hidden />} href="/projects" />
            <Button variant="secondary" label="Download Resume" icon={<Download aria-hidden />} href={profile.cv.href} download={profile.cv.fileName} />
          </div>
          <ContactLinks only={["LinkedIn", "GitHub"]} />
        </div>
        <Stage id="top" className="hero-stage" />
      </div>
    </section>
  );
}
