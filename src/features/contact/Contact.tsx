import { Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Section } from "@/components/Section";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { Button } from "@/components/ui/button";
import { HandshakeIllustration } from "@/components/PortfolioIllustrations";
import { profile } from "@/config/profile";
import { ContactForm } from "./ContactForm";

const details = [
  { label: "Phone", icon: Phone, value: profile.phone.label, href: profile.phone.href },
  { label: "LinkedIn", icon: Linkedin, value: profile.linkedin.label, href: profile.linkedin.href },
  { label: "Location", icon: MapPin, value: profile.location },
];

export function Contact() {
  return (
    <Section id="contact" title="Let’s make it work." description="Open to conversations about frontend engineering roles and interesting projects.">
      <div className="contact-hub">
        <div className="space-y-6">
          <p className="display-type max-w-lg text-3xl leading-tight sm:text-4xl">Have a complex interface to make clearer?</p>
          <p className="max-w-md text-sm leading-6 text-muted-foreground">Tell me what you’re building. I’d be glad to hear about the team, the product, and where frontend engineering can help.</p>
          <div className="contact-email-card">
            <HandshakeIllustration className="contact-handshake" />
            <div className="contact-email-actions">
              <p className="eyebrow text-muted-foreground">Direct email</p>
              <a href={`mailto:${profile.email}`} className="contact-email-link focus-ring">{profile.email}</a>
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary" size="sm" label="Start an email" icon={<Mail aria-hidden />} href={`mailto:${profile.email}`} />
                <CopyEmailButton email={profile.email} />
              </div>
            </div>
          </div>
          <dl className="divide-y border-y">
            {details.map(({ label, icon: Icon, value, href }) => (
              <div key={label} className="flex gap-4 py-4">
                <Icon aria-hidden className="mt-1 size-4 shrink-0 text-muted-foreground" />
                <div className="min-w-0 break-words">
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd>
                    {href ? (
                      <a
                        href={href}
                        className="detail-link"
                        {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                      >
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <ContactForm />
      </div>
    </Section>
  );
}
