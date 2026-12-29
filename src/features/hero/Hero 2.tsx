import { Download, Mail, MapPin, Phone } from "lucide-react";
import profileImage from "@/assets/profile.jpg";
import { Button } from "@/components/ui/button";
import { profile } from "@/config/profile";

export function Hero() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-16">
      <div className="container grid items-center gap-12 py-16 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:py-24 lg:gap-20">
        <div className="space-y-8">
          <div className="space-y-3">
            <h1 id="about-title" className="text-4xl font-semibold sm:text-5xl lg:text-6xl">
              {profile.name}
            </h1>
            <p className="text-xl text-primary sm:text-2xl">{profile.role}</p>
          </div>

          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            Nearly 3 years of experience developing scalable, HIPAA-compliant healthcare web
            applications with React 18, TypeScript and Redux Toolkit.
          </p>

          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href="#contact">Get in touch</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={profile.cv.href} download={profile.cv.fileName}>
                <Download aria-hidden />
                Download CV
              </a>
            </Button>
          </div>

          <ul className="space-y-3 border-t pt-6 text-sm text-muted-foreground">
            <li className="flex items-center gap-3">
              <MapPin aria-hidden className="size-4 shrink-0" />
              {profile.location}
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className="focus-ring inline-flex items-center gap-3 rounded-sm hover:text-foreground">
                <Mail aria-hidden className="size-4 shrink-0" />
                {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.phone.href} className="focus-ring inline-flex items-center gap-3 rounded-sm hover:text-foreground">
                <Phone aria-hidden className="size-4 shrink-0" />
                {profile.phone.label}
              </a>
            </li>
          </ul>
        </div>

        <img
          src={profileImage}
          alt={`${profile.name} seated at a café table`}
          width={640}
          height={800}
          className="w-full max-w-sm justify-self-center rounded-2xl border object-cover md:justify-self-end"
        />
      </div>
    </section>
  );
}
