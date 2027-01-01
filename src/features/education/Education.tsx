import { certifications, degree } from "./data";

export function Education() {
  return (
    <div className="education">
      <section aria-labelledby="education-title" data-reveal>
        <h3 id="education-title" className="title">Education</h3>
        <p>{degree.title}</p>
        <p className="muted">{degree.institute}, {degree.years}</p>
      </section>
      <section aria-labelledby="certifications-title" data-reveal>
        <h3 id="certifications-title" className="title">Certifications</h3>
        <ul>{certifications.map((certification) => <li key={certification}>{certification}</li>)}</ul>
      </section>
    </div>
  );
}
