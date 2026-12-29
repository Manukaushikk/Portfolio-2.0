import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import profileImage from "@/assets/profile.jpg";
import { Button } from "@/components/ui/button";
import { profile } from "@/config/profile";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="page-shell scroll-mt-16">
      <div className="hero-grid">
        <div className="reveal">
          <div className="hero-meta-row">
            <p className="eyebrow"><span className="hero-index">01 / </span>Frontend developer · Noida, India</p>
            <p className="availability-status"><span aria-hidden="true" />Open to frontend opportunities</p>
          </div>
          <h1 id="hero-title" className="hero-title">Building <em>clarity</em><br className="sm:hidden" /> into complex interfaces.</h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            I’m {profile.name}, a frontend developer with nearly 3 years of experience building scalable web applications, with a focus on healthcare.
          </p>
          <div className="hero-actions mt-8 flex flex-wrap items-center gap-3 text-sm font-medium">
            <Button asChild size="lg">
              <a href="/contact">Talk about a role <ArrowUpRight aria-hidden className="size-4" /></a>
            </Button>
            <a href="/projects" className="focus-ring editorial-link ml-2">Explore selected work <ArrowDownRight aria-hidden className="size-4" /></a>
            <a href={profile.cv.href} download={profile.cv.fileName} className="focus-ring editorial-link text-muted-foreground"><Download aria-hidden className="size-4" /> Resume</a>
          </div>
        </div>

        <figure className="hero-photo reveal" style={{ animationDelay: "120ms" }}>
          <img src={profileImage} alt={`${profile.name} seated at a café table`} width={640} height={800} fetchPriority="high" />
          <figcaption><span>Product minded. Detail driven.</span><span className="hero-index">MK—01</span></figcaption>
        </figure>
      </div>

      <div className="flex flex-col gap-3 border-t border-[var(--rule)] py-4 text-xs tracking-[0.015em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p><span className="signal-dot" />React, TypeScript, healthcare systems</p>
        <a href="/about" className="focus-ring editorial-link w-fit">A little about how I work <ArrowDownRight aria-hidden className="size-3.5" /></a>
      </div>
    </section>
  );
}
