import { Section } from "@/components/Section";

export function About() {
  return (
    <Section id="about" title="The work" description="Frontend engineering grounded in the people and processes behind a product.">
      <div className="grid gap-8 md:grid-cols-[1.15fr_0.85fr] md:gap-14">
        <p className="display-type max-w-2xl text-3xl leading-[1.16] sm:text-4xl">
          I make complex workflows feel <em className="text-primary">clear, capable,</em> and considered.
        </p>
        <div className="space-y-5 text-sm leading-7 text-muted-foreground">
          <p>With nearly 3 years in frontend development, I’ve worked across healthcare products where interfaces need to make dense information and multi-step work easier to navigate.</p>
          <p>I bring React and TypeScript craft, a systems view of reusable UI, and care for the details that make a product dependable day to day.</p>
        </div>
      </div>
      <div className="mt-12 grid gap-5 border-t border-[var(--rule)] pt-5 sm:grid-cols-3">
        <div><p className="eyebrow text-muted-foreground">01 / Product</p><p className="mt-2 text-sm">Interfaces for real, consequential workflows.</p></div>
        <div><p className="eyebrow text-muted-foreground">02 / Practice</p><p className="mt-2 text-sm">Reusable components and thoughtful state.</p></div>
        <div><p className="eyebrow text-muted-foreground">03 / Partnership</p><p className="mt-2 text-sm">Close collaboration with backend and QA.</p></div>
      </div>
    </Section>
  );
}
